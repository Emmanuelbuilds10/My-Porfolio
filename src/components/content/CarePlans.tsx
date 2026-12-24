import { Check, ChevronDown, MessageCircle, Minus, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { getPublicCarePlans } from "@/lib/catalog";
import type { CarePlan } from "@/lib/services";
import { cn } from "@/lib/utils";

/** Limit lines that appear in every plan; shown once in the shared note. */
function sharedLines(plans: CarePlan[], key: "limits" | "excludes"): string[] {
  if (plans.length === 0) return [];
  return plans[0][key].filter((line) => plans.every((plan) => plan[key].includes(line)));
}

/** Plan-specific limits and exclusions that are not shared by every plan. */
function CarePlanDetails({ limits, excludes }: { limits: string[]; excludes: string[] }) {
  return (
    <div className="space-y-4">
      <div>
        <h5 className="text-[11px] font-medium tracking-[0.1em] text-faint uppercase">
          Plan limits
        </h5>
        <ul className="mt-2.5 space-y-2">
          {limits.map((limit) => (
            <li key={limit} className="flex items-start gap-2.5 text-xs leading-6 text-muted">
              <Minus aria-hidden className="mt-1 size-3.5 shrink-0 text-faint" />
              {limit}
            </li>
          ))}
        </ul>
      </div>

      {excludes.length > 0 ? (
        <div className="border-t border-line pt-4">
          <h5 className="text-[11px] font-medium tracking-[0.1em] text-faint uppercase">
            Not included
          </h5>
          <ul className="mt-2.5 space-y-2">
            {excludes.map((entry) => (
              <li key={entry} className="flex items-start gap-2.5 text-xs leading-6 text-muted">
                <X aria-hidden className="mt-1 size-3.5 shrink-0 text-faint" />
                {entry}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/** Website care plans band, used on the Services page. */
export async function CarePlans({ className }: { className?: string }) {
  const carePlans = await getPublicCarePlans();
  if (carePlans.length === 0) return null;

  const commonLimits = sharedLines(carePlans, "limits");
  const commonExcludes = sharedLines(carePlans, "excludes");

  return (
    <section id="care-plans" className={cn("mt-10 scroll-mt-24 md:mt-14", className)}>
      <Container>
        <div className="grid gap-3 md:grid-cols-2 md:items-end md:gap-4">
          <div>
            <Eyebrow>Website care</Eyebrow>
            <h2 className="mt-2.5 max-w-[520px] font-serif text-[clamp(1.5rem,3.2vw,2.3rem)] leading-[1.15] text-fg">
              Keep your website updated and looked after after launch.
            </h2>
          </div>
          <p className="text-sm leading-6 text-muted md:max-w-[380px] md:justify-self-end md:text-right">
            A care plan gives you a reliable person to call when something needs updating,
            fixing or changing.
          </p>
        </div>

        <div className="mt-stack grid gap-3 md:gap-4 lg:grid-cols-3">
          {carePlans.map((plan, index) => {
            const planLimits = plan.limits.filter((limit) => !commonLimits.includes(limit));
            const planExcludes = plan.excludes.filter((entry) => !commonExcludes.includes(entry));
            const hasDetails = planLimits.length > 0 || planExcludes.length > 0;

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
                    {plan.priceNgn}
                    <span className="ml-2 text-base text-muted">/ {plan.priceUsd}</span>
                  </p>
                  <p className="mt-1 text-xs text-faint">Starting price per month</p>

                  <div className="mt-4 flex-1 md:mt-5">
                    <ul className="space-y-1.5 md:space-y-2">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-xs leading-5 text-muted md:text-sm md:leading-6"
                        >
                          <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-accent-text md:mt-1" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {hasDetails ? (
                      <details className="group mt-4 border-t border-line pt-4 md:mt-5 md:pt-5">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-0.5 text-xs font-medium text-accent-text md:text-sm [&::-webkit-details-marker]:hidden">
                          Plan limits and exclusions
                          <ChevronDown
                            aria-hidden
                            className="size-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                          />
                        </summary>
                        <div className="mt-4">
                          <CarePlanDetails limits={planLimits} excludes={planExcludes} />
                        </div>
                      </details>
                    ) : null}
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

        <div className="mt-4 rounded-card border border-line bg-veil px-4 py-3 text-xs leading-6 text-muted md:px-5 md:py-4">
          <p className="font-medium text-fg">Applies to all care plans</p>
          <ul className="mt-1.5 flex flex-wrap gap-x-6 gap-y-1">
            {[...commonLimits, ...commonExcludes].map((line) => (
              <li key={line} className="flex items-start gap-2">
                <Minus aria-hidden className="mt-1.5 size-3 shrink-0 text-faint" />
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-faint">
            Extra work outside a plan is quoted before it starts.
          </p>
        </div>
      </Container>
    </section>
  );
}
