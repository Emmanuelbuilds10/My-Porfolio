import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { getPublicCarePlans } from "@/lib/catalog";
import { cn } from "@/lib/utils";

/**
 * Short care-plan introduction for the homepage. The Services page carries the
 * full feature lists; this section shows the plan names, prices and one line
 * each, then sends visitors to the details or to the enquiry form.
 */
export async function CarePlansIntro({ className }: { className?: string }) {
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

        <div className="mt-stack grid gap-4 sm:grid-cols-3 sm:gap-card">
          {carePlans.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 80} className="h-full">
              <article
                className={cn(
                  "flex h-full flex-col rounded-card border bg-veil p-5 md:p-6",
                  plan.highlighted ? "border-accent/70 shadow-card" : "border-line",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-lg text-fg">{plan.name}</h3>
                  {plan.highlighted ? (
                    <span className="rounded-pill bg-accent-soft px-2.5 py-1 text-[10px] font-medium tracking-[0.08em] text-accent-text uppercase">
                      Popular
                    </span>
                  ) : null}
                </div>

                <p className="mt-3 font-serif text-2xl leading-tight text-fg">
                  {plan.priceNgn}
                  <span className="ml-2 text-sm text-muted">/ {plan.priceUsd}</span>
                </p>
                <p className="mt-1 text-xs text-faint">Starting price per month</p>

                <p className="mt-3 flex-1 text-sm leading-6 text-muted">{plan.description}</p>

                <Link
                  href="/services#care-plans"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-accent-text transition-colors hover:text-fg"
                >
                  See what is included
                  <ArrowRight aria-hidden className="size-3.5" />
                  <span className="sr-only"> in the {plan.name} plan</span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3">
          <ButtonLink href="/contact?service=website-maintenance" variant="secondary">
            <MessageCircle aria-hidden className="size-4" />
            Ask about a care plan
          </ButtonLink>
          <p className="max-w-[560px] text-center text-xs leading-6 text-faint">
            Care plans cover the work listed in each plan. Extra work is quoted before it
            starts. Prices are starting points and are confirmed in your quote.
          </p>
        </div>
      </Container>
    </section>
  );
}
