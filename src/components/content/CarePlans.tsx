import { Check, ChevronDown, MessageCircle, Minus, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { getPublicCarePlans } from "@/lib/catalog";
import type { CarePlan } from "@/lib/services";
import { cn } from "@/lib/utils";

/** Plan limits and exclusions for one care plan. */
function CarePlanDetails({ plan }: { plan: CarePlan }) {
  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-[11px] font-medium tracking-[0.1em] text-faint uppercase">
          Plan limits
        </h4>
        <ul className="mt-2.5 space-y-2">
          {plan.limits.map((limit) => (
            <li key={limit} className="flex items-start gap-2.5 text-xs leading-6 text-muted">
              <Minus aria-hidden className="mt-1 size-3.5 shrink-0 text-faint" />
              {limit}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-line pt-4">
        <h4 className="text-[11px] font-medium tracking-[0.1em] text-faint uppercase">
          Not included
        </h4>
        <ul className="mt-2.5 space-y-2">
          {plan.excludes.map((entry) => (
            <li key={entry} className="flex items-start gap-2.5 text-xs leading-6 text-muted">
              <X aria-hidden className="mt-1 size-3.5 shrink-0 text-faint" />
              {entry}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Website care plans band, used on the Services page. */
export async function CarePlans({ className }: { className?: string }) {
  const carePlans = await getPublicCarePlans();
  if (carePlans.length === 0) return null;

  return (
    <section id="care-plans" className={cn("mt-section scroll-mt-24", className)}>
      <Container>
        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <div>
            <Eyebrow>Website care</Eyebrow>
            <h2 className="mt-4 max-w-[520px] font-serif text-[clamp(1.6rem,3.2vw,2.3rem)] leading-[1.15] text-fg">
              Keep your website updated and looked after after launch.
            </h2>
          </div>
          <p className="text-sm leading-7 text-muted md:max-w-[380px] md:justify-self-end md:pt-2 md:text-right">
            A care plan gives you a reliable person to call when something needs updating,
            fixing or changing. Plans are monthly and can be cancelled with notice.
          </p>
        </div>

        <div className="mt-stack grid gap-card lg:grid-cols-3">
          {carePlans.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 80} className="h-full">
              <article
                className={cn(
                  "flex h-full flex-col rounded-card border bg-veil p-6 md:p-7",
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
                <p className="mt-2 text-sm leading-relaxed text-muted">{plan.description}</p>

                <p className="mt-6 font-serif text-2xl leading-tight text-fg">
                  {plan.priceNgn}
                  <span className="ml-2 text-base text-muted">/ {plan.priceUsd}</span>
                </p>
                <p className="mt-1 text-xs text-faint">Starting price per month</p>

                <div className="mt-6 flex-1">
                  <h4 className="text-[11px] font-medium tracking-[0.1em] text-accent-text uppercase">
                    Included each month
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm leading-6 text-muted">
                        <Check aria-hidden className="mt-1 size-3.5 shrink-0 text-accent-text" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 hidden border-t border-line pt-5 md:block">
                    <CarePlanDetails plan={plan} />
                  </div>

                  <details className="group mt-5 border-t border-line pt-5 md:hidden">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-accent-text [&::-webkit-details-marker]:hidden">
                      Plan limits and exclusions
                      <ChevronDown
                        aria-hidden
                        className="size-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                      />
                    </summary>
                    <div className="mt-4">
                      <CarePlanDetails plan={plan} />
                    </div>
                  </details>
                </div>

                <ButtonLink
                  href="/contact?service=website-maintenance"
                  variant={plan.highlighted ? "primary" : "secondary"}
                  className="mt-7"
                  fullWidth
                >
                  <MessageCircle aria-hidden className="size-4" />
                  Ask about {plan.name}
                </ButtonLink>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-xs leading-6 text-faint">
          Care plans cover the work listed above. Extra work outside a plan is quoted before
          it starts. Prices are starting points and are confirmed in your quote.
        </p>
      </Container>
    </section>
  );
}
