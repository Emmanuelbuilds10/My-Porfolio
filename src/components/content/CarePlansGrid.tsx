"use client";

import { Check, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { usePricingCurrency } from "@/components/content/PricingCurrency";
import type { CarePlan } from "@/lib/services";
import { cn } from "@/lib/utils";

/** Care plan cards that follow the shared ₦ / $ toggle. */
export function CarePlansGrid({ plans }: { plans: CarePlan[] }) {
  const { currency } = usePricingCurrency();

  return (
    <div className="mt-stack grid gap-3 md:gap-4 lg:grid-cols-3">
      {plans.map((plan, index) => {
        const price = currency === "ngn" ? plan.priceNgn : plan.priceUsd;

        return (
          <Reveal key={plan.id} delay={index * 70} className="h-full">
            <article
              className={cn(
                "flex h-full flex-col rounded-card border bg-veil p-4 md:p-6",
                plan.highlighted ? "border-accent/70 shadow-card" : "border-line",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-xl text-fg">{plan.name}</h3>
                {plan.highlighted ? (
                  <span className="rounded-pill bg-accent-soft px-3 py-1 text-[11px] font-medium tracking-[0.08em] text-accent-text uppercase">
                    Recommended
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-xs leading-5 text-muted md:text-sm md:leading-6">
                {plan.description}
              </p>

              <p className="mt-3 font-serif text-2xl leading-tight text-fg md:mt-4">
                {price}
              </p>
              <p className="mt-1 text-xs text-faint">Starting price per month</p>

              <div className="mt-4 flex-1 md:mt-5">
                <ul className="space-y-1.5 md:space-y-2">
                  {plan.features.slice(0, 4).map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-xs leading-5 text-muted md:text-sm md:leading-6"
                    >
                      <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-accent-text md:mt-1" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <ButtonLink
                href="/contact?service=website-maintenance"
                variant={plan.highlighted ? "primary" : "secondary"}
                className="mt-4 md:mt-5"
                fullWidth
              >
                <MessageCircle aria-hidden className="size-4" />
                Ask about {plan.name}
              </ButtonLink>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
