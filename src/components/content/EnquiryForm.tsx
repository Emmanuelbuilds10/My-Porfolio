"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CircleAlert, CircleCheck, MessageCircle, Send } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { sendEnquiry } from "@/lib/actions/enquiry";
import { budgetOptions, timelineOptions } from "@/lib/services";
import { site, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const FIELD =
  "h-11 w-full rounded-button border border-line-strong bg-well px-4 text-sm text-fg placeholder:text-faint " +
  "transition-colors duration-200 ease-out-soft " +
  "hover:border-accent/60 focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none " +
  "aria-[invalid=true]:border-danger aria-[invalid=true]:focus:ring-danger";

const LABEL = "mb-2 block text-xs font-medium text-muted";

interface EnquiryFormProps {
  services: { slug: string; title: string }[];
  /** Pre-selected service from `?service=` on the Contact page. */
  defaultService?: string;
  /** WhatsApp link built from the admin contact settings. */
  whatsappHref?: string;
}

/**
 * Project enquiry form. Uses a Server Action through `useActionState`, so it
 * submits and validates with or without JavaScript. Error messages appear
 * beside the field and in the status line. On success the form clears.
 */
export function EnquiryForm({ services, defaultService, whatsappHref }: EnquiryFormProps) {
  const [state, formAction, pending] = useActionState(sendEnquiry, null);
  const formRef = useRef<HTMLFormElement>(null);
  const errors = state && !state.ok ? (state.fieldErrors ?? {}) : {};

  const selected =
    defaultService && services.some((service) => service.slug === defaultService)
      ? defaultService
      : defaultService === "not-sure"
        ? "not-sure"
        : "";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [service, setService] = useState(selected);
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form
      ref={formRef}
      action={formAction}
      onReset={() => {
        // React also resets after a failed submit. Only clear after success so
        // a visitor never loses what they typed when a field needs fixing.
        if (!state?.ok) return;
        setFullName("");
        setEmail("");
        setBusinessName("");
        setService(selected);
        setBudget("");
        setTimeline("");
        setDescription("");
      }}
      className="rounded-card border border-line bg-panel/40 p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-full-name" className={LABEL}>
            Full name <span className="text-accent-text">*</span>
          </label>
          <input
            id="enquiry-full-name"
            name="fullName"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            autoComplete="name"
            placeholder="Your full name"
            required
            maxLength={120}
            aria-invalid={Boolean(errors.fullName) || undefined}
            aria-describedby={errors.fullName ? "enquiry-full-name-error" : undefined}
            className={FIELD}
          />
          {errors.fullName ? (
            <p id="enquiry-full-name-error" className="mt-1.5 text-xs text-danger">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="enquiry-email" className={LABEL}>
            Email address <span className="text-accent-text">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            inputMode="email"
            autoComplete="email"
            placeholder="you@business.com"
            required
            maxLength={254}
            aria-invalid={Boolean(errors.email) || undefined}
            aria-describedby={errors.email ? "enquiry-email-error" : undefined}
            className={FIELD}
          />
          {errors.email ? (
            <p id="enquiry-email-error" className="mt-1.5 text-xs text-danger">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="enquiry-business" className={LABEL}>
            Business name <span className="font-normal text-faint">(optional)</span>
          </label>
          <input
            id="enquiry-business"
            name="businessName"
            value={businessName}
            onChange={(event) => setBusinessName(event.target.value)}
            autoComplete="organization"
            placeholder="Your business name"
            maxLength={120}
            aria-invalid={Boolean(errors.businessName) || undefined}
            aria-describedby={errors.businessName ? "enquiry-business-error" : undefined}
            className={FIELD}
          />
          {errors.businessName ? (
            <p id="enquiry-business-error" className="mt-1.5 text-xs text-danger">
              {errors.businessName}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="enquiry-service" className={LABEL}>
            Service required <span className="text-accent-text">*</span>
          </label>
          <Select
            id="enquiry-service"
            name="service"
            required
            value={service}
            onChange={setService}
            aria-label="Service required"
            aria-invalid={Boolean(errors.service) || undefined}
            aria-describedby={errors.service ? "enquiry-service-error" : undefined}
            options={[
              { value: "", label: "Select a service", disabled: true },
              ...services.map((item) => ({ value: item.slug, label: item.title })),
              { value: "not-sure", label: "I'm not sure yet" },
            ]}
          />
          {errors.service ? (
            <p id="enquiry-service-error" className="mt-1.5 text-xs text-danger">
              {errors.service}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="enquiry-budget" className={LABEL}>
            Budget range <span className="text-accent-text">*</span>
          </label>
          <Select
            id="enquiry-budget"
            name="budget"
            required
            value={budget}
            onChange={setBudget}
            aria-label="Budget range"
            aria-invalid={Boolean(errors.budget) || undefined}
            aria-describedby={errors.budget ? "enquiry-budget-error" : undefined}
            options={[
              { value: "", label: "Select a range", disabled: true },
              ...budgetOptions.map((option) => ({ value: option, label: option })),
            ]}
          />
          {errors.budget ? (
            <p id="enquiry-budget-error" className="mt-1.5 text-xs text-danger">
              {errors.budget}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="enquiry-timeline" className={LABEL}>
            Preferred timeline <span className="text-accent-text">*</span>
          </label>
          <Select
            id="enquiry-timeline"
            name="timeline"
            required
            value={timeline}
            onChange={setTimeline}
            aria-label="Preferred timeline"
            aria-invalid={Boolean(errors.timeline) || undefined}
            aria-describedby={errors.timeline ? "enquiry-timeline-error" : undefined}
            options={[
              { value: "", label: "Select a timeline", disabled: true },
              ...timelineOptions.map((option) => ({ value: option, label: option })),
            ]}
          />
          {errors.timeline ? (
            <p id="enquiry-timeline-error" className="mt-1.5 text-xs text-danger">
              {errors.timeline}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-description" className={LABEL}>
            Project description <span className="text-accent-text">*</span>
          </label>
          <textarea
            id="enquiry-description"
            name="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={6}
            required
            minLength={10}
            maxLength={4000}
            placeholder="Tell me about your business, what you need the website to do and any pages or features you already have in mind."
            aria-invalid={Boolean(errors.description) || undefined}
            aria-describedby={errors.description ? "enquiry-description-error" : undefined}
            className={cn(FIELD, "h-auto resize-y py-3")}
          />
          {errors.description ? (
            <p id="enquiry-description-error" className="mt-1.5 text-xs text-danger">
              {errors.description}
            </p>
          ) : null}
        </div>
      </div>

      {/* Honeypot — off-screen, unreachable by keyboard, ignored by people. */}
      <div aria-hidden className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="enquiry-website">Website</label>
        <input id="enquiry-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" size="lg" fullWidth loading={pending} className="mt-6">
        <Send aria-hidden className="size-4" />
        Send enquiry
      </Button>

      <p
        role={state && !state.ok ? "alert" : "status"}
        aria-live="polite"
        className={cn(
          "mt-4 flex items-center justify-center gap-2 text-center text-xs",
          state?.ok ? "text-success" : "text-danger",
        )}
      >
        {state ? (
          <>
            {state.ok ? (
              <CircleCheck aria-hidden className="size-3.5 shrink-0" />
            ) : (
              <CircleAlert aria-hidden className="size-3.5 shrink-0" />
            )}
            <span>{state.message}</span>
          </>
        ) : null}
      </p>

      <div className="mt-5 flex flex-col items-center gap-2 border-t border-line pt-5">
        <p className="text-center text-xs text-muted">Prefer to chat directly?</p>
        <ButtonLink
          href={
            whatsappHref ??
            whatsappUrl("Hi Emmanuel, I would like to ask about a website project.")
          }
          variant="secondary"
          fullWidth
        >
          <MessageCircle aria-hidden className="size-4" />
          Chat on WhatsApp
        </ButtonLink>
        <p className="text-center text-[11px] text-faint">
          Or email{" "}
          <a
            href={`mailto:${site.email}`}
            className="text-accent-text underline underline-offset-2 transition-colors hover:text-fg"
          >
            {site.email}
          </a>
        </p>
      </div>

      <p className="mt-4 text-center text-[11px] leading-5 text-faint">
        I&rsquo;ll use these details only to reply to your enquiry. Sending the form does not
        commit you to anything. Read the{" "}
        <Link
          href="/privacy"
          className="text-accent-text underline underline-offset-2 transition-colors hover:text-fg"
        >
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
