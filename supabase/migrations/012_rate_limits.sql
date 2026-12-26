-- =============================================================================
-- 012_rate_limits.sql — Shared rate-limit buckets for the public forms
--
-- Stores a counter per form + client address so every serverless instance
-- shares the same budget (the in-memory fallback only covers one process).
-- The table has RLS enabled with no policies: only the security definer
-- function below may read or write it. Safe to run more than once.
-- =============================================================================

create table if not exists public.rate_limits (
  bucket text primary key,
  count integer not null default 0,
  reset_at timestamptz not null
);

alter table public.rate_limits enable row level security;
revoke all on table public.rate_limits from anon, authenticated;

-- Atomically count one request. Returns whether it is allowed and, when not,
-- how many seconds remain in the window.
create or replace function public.check_rate_limit(
  p_key text,
  p_limit integer,
  p_window_seconds integer
)
returns table (allowed boolean, retry_after integer)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_now timestamptz := now();
  v_count integer;
  v_reset timestamptz;
begin
  insert into public.rate_limits as rl (bucket, count, reset_at)
  values (p_key, 1, v_now + p_window_seconds * interval '1 second')
  on conflict (bucket) do update
    set count = case when rl.reset_at <= v_now then 1 else rl.count + 1 end,
        reset_at = case when rl.reset_at <= v_now
                        then v_now + p_window_seconds * interval '1 second'
                        else rl.reset_at end
  returning rl.count, rl.reset_at into v_count, v_reset;

  -- Occasional cleanup of expired buckets, so no cron job is needed.
  if random() < 0.02 then
    delete from public.rate_limits where reset_at <= v_now;
  end if;

  return query
    select
      v_count <= p_limit,
      case
        when v_count <= p_limit then 0
        else greatest(1, ceil(extract(epoch from (v_reset - v_now)))::integer)
      end;
end;
$$;

revoke all on function public.check_rate_limit(text, integer, integer) from public;
grant execute on function public.check_rate_limit(text, integer, integer) to anon, authenticated;
