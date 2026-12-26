"use server";

import { checkRateLimit, clientKey } from "@/lib/rate-limit";
import { createPublicClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/queries";
import { isValidEmail, normalizeEmail } from "@/lib/validation";
import { getPublicServices } from "@/lib/catalog";
import { budgetOptions, timelineOptions } from "@/lib/services";
import { site } from "@/lib/site";
import type { ActionResult } from "@/lib/types";

const NOT_SURE = "not-sure";

interface InsertError {
  code?: string;
  message: string;
}

/**
 * True when the database accepts the base messages table but has not applied
 * migration 007 yet. The action then saves the enquiry with the structured
 * details inside the message text so no submission is lost.
 */
function isMissingEnquiryColumn(error: InsertError): boolean {
  return (
    error.code === "PGRST204" ||
    /(business_name|service|budget|timeline)/i.test(error.message)
  );
}

/**
 * Project enquiry form (Contact page).
 *
 * Validates every field on the server, rate limits the sender and saves the
 * enquiry into the existing `messages` table with structured enquiry columns.
 * The public INSERT policy is all the anon key needs — there is no SELECT
 * policy for the public, so enquiry records stay readable only by the admin.
 * New rows arrive with `is_read = false`, which marks them unread in the admin
 * inbox and menu badge.
 */
export async function sendEnquiry(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const limit = await checkRateLimit(await clientKey("enquiry"), 5, 10 * 60_000);
  if (!limit.ok) {
    return {
      ok: false,
      message: `Too many enquiries from this connection. Try again in ${limit.retryAfterSeconds}s, or email me at ${site.email}.`,
    };
  }

  // Honeypot. A real person cannot see or reach this field, so anything in it
  // is a bot — return the success shape and drop the submission.
  const honeypot = String(formData.get("website") ?? "").trim();
  if (honeypot) {
    return { ok: true, message: "Thanks — your enquiry has been sent. I will reply by email soon." };
  }

  const fullName = String(formData.get("fullName") ?? "")
    .replace(/\s+/g, " ")
    .trim();
  const email = normalizeEmail(String(formData.get("email") ?? ""));
  const businessName = String(formData.get("businessName") ?? "").trim();
  const serviceSlug = String(formData.get("service") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const budget = String(formData.get("budget") ?? "").trim();
  const timeline = String(formData.get("timeline") ?? "").trim();

  const fieldErrors: Record<string, string> = {};

  if (!fullName) {
    fieldErrors.fullName = "Enter your full name.";
  } else if (fullName.length < 2) {
    fieldErrors.fullName = "Enter at least 2 characters for your full name.";
  } else if (fullName.length > 120) {
    fieldErrors.fullName = "Keep your full name under 120 characters.";
  }

  if (!email) {
    fieldErrors.email = "Enter your email address.";
  } else if (!isValidEmail(email)) {
    fieldErrors.email = "Enter a valid email address, such as name@business.com.";
  }

  if (businessName.length > 120) {
    fieldErrors.businessName = "Keep the business name under 120 characters.";
  }

  const serviceTitle =
    serviceSlug === NOT_SURE
      ? "Not sure yet"
      : serviceSlug
        ? (await getPublicServices()).find((item) => item.slug === serviceSlug)?.title
        : undefined;
  if (!serviceTitle) {
    fieldErrors.service = "Choose the service you need, or select “I'm not sure yet”.";
  }

  if (!budget) {
    fieldErrors.budget = "Choose an estimated budget.";
  } else if (!budgetOptions.includes(budget as (typeof budgetOptions)[number])) {
    fieldErrors.budget = "Choose one of the listed budget ranges.";
  }

  if (!timeline) {
    fieldErrors.timeline = "Choose your preferred timeline.";
  } else if (!timelineOptions.includes(timeline as (typeof timelineOptions)[number])) {
    fieldErrors.timeline = "Choose one of the listed timelines.";
  }

  if (!description) {
    fieldErrors.description = "Describe your project.";
  } else if (description.length < 10) {
    fieldErrors.description = "Add at least 10 characters about your project.";
  } else if (description.length > 4000) {
    fieldErrors.description = "Keep your project description under 4000 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      message: `The enquiry form isn't connected yet. Please email me at ${site.email} or message me on WhatsApp.`,
    };
  }

  const nameParts = fullName.split(" ");
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(" ") || "—";

  const message = [
    "Project enquiry from the contact page.",
    "",
    `Service: ${serviceTitle}`,
    `Business name: ${businessName || "Not provided"}`,
    `Estimated budget: ${budget}`,
    `Preferred timeline: ${timeline}`,
    "",
    "Project description:",
    description,
  ].join("\n");

  const baseRow = {
    first_name: firstName,
    last_name: lastName,
    email,
    phone: null,
    message,
    is_read: false,
  };

  const fullRow = {
    ...baseRow,
    business_name: businessName || null,
    service: serviceTitle,
    budget,
    timeline,
  };

  const supabase = createPublicClient();
  let { error } = await supabase.from("messages").insert(fullRow);

  if (error && isMissingEnquiryColumn(error)) {
    // Migration 007 has not been run on this database yet. Fall back to the
    // original columns; the details are still in the message text.
    ({ error } = await supabase.from("messages").insert(baseRow));
  }

  if (error) {
    console.error("sendEnquiry:", error.message);
    return {
      ok: false,
      message: `The enquiry could not be saved right now. Please email me at ${site.email} or message me on WhatsApp.`,
    };
  }

  return {
    ok: true,
    message: "Thanks — your enquiry has been sent. I will reply by email soon.",
  };
}
