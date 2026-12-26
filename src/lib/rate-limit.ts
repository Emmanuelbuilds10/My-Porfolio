import { headers } from "next/headers";
import { isSupabaseConfigured } from "@/lib/queries";
import { createPublicClient } from "@/lib/supabase/server";

/**
 * Rate limiting for the public forms (contact, enquiry, newsletter) and the
 * admin login: `limit` requests per `windowMs` per client address.
 *
 * `checkRateLimit` uses the shared `rate_limits` table through the
 * `check_rate_limit` database function (migration 012), so every serverless
 * instance counts against the same budget. The in-memory counter below stays
 * as a fallback for local demo mode or a database that has not run the
 * migration yet — it only covers a single process, so it is the cheap second
 * line, not the whole defence.
 */

interface Window {
  count: number;
  resetAt: number;
}

const windows = new Map<string, Window>();

/** Cap the map so a flood of distinct addresses cannot grow it without bound. */
const MAX_TRACKED = 5000;

function sweep(now: number) {
  for (const [key, window] of windows) {
    if (window.resetAt <= now) windows.delete(key);
  }
}

export interface RateLimitResult {
  ok: boolean;
  /** Seconds until the caller may try again (0 when allowed). */
  retryAfterSeconds: number;
}

/** Process-local counter. Use `checkRateLimit` from app code instead. */
function memoryRateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const now = Date.now();
  const existing = windows.get(key);

  if (!existing || existing.resetAt <= now) {
    if (windows.size >= MAX_TRACKED) sweep(now);
    windows.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= limit) {
    return { ok: false, retryAfterSeconds: Math.ceil((existing.resetAt - now) / 1000) };
  }

  existing.count += 1;
  return { ok: true, retryAfterSeconds: 0 };
}

interface RateLimitRow {
  allowed?: boolean;
  retry_after?: number;
}

/**
 * Record one request for `key`. Shared across instances through Supabase when
 * configured; falls back to the in-memory counter on any database error so a
 * database hiccup never blocks a real form submission.
 */
export async function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): Promise<RateLimitResult> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await createPublicClient().rpc("check_rate_limit", {
        p_key: key,
        p_limit: limit,
        p_window_seconds: Math.max(1, Math.ceil(windowMs / 1000)),
      });
      if (!error) {
        const row = (Array.isArray(data) ? data[0] : data) as RateLimitRow | null;
        if (row && typeof row.allowed === "boolean") {
          return { ok: row.allowed, retryAfterSeconds: row.retry_after ?? 0 };
        }
      }
    } catch {
      // Fall through to the in-memory counter.
    }
  }
  return memoryRateLimit(key, limit, windowMs);
}

/**
 * Bucket key for the current request: the first `x-forwarded-for` hop (what
 * Vercel and most proxies set) with a scope so the forms cannot spend each
 * other's budget.
 *
 * With no forwarding header — local development, or a proxy that strips it —
 * everything shares one bucket, which is the safe direction to fail.
 */
export async function clientKey(scope: string): Promise<string> {
  const store = await headers();
  const forwarded = store.get("x-forwarded-for");
  const address =
    forwarded?.split(",")[0]?.trim() || store.get("x-real-ip")?.trim() || "unknown";
  return `${scope}:${address}`;
}
