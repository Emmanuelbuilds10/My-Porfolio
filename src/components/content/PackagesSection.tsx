import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Minus, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { getPublicPackages } from "@/lib/catalog";
import type { Package } from "@/lib/services";
import { cn } from "@/lib/utils";

/** number of headline inclusions shown before "more details". */
const HEADLINE_FEATURES = 3;

/** Remaining inclusions, handover items, limits and exclusions for one package. */
function PackageDetails({ item }: { item: Package }) {
  const extraFeatures = item.features.slice(HEADLINE_FEATURES);

  return (
    <div className="space-y-4">
      {extraFeatures.length > 0 ? (
        <div>
          <h5 className="text-[11px] font-medium tracking-[0.1em] text-faint uppercase">
            More inclusions
          </h5>
          <ul className="mt-2.5 space-y-2">
            {extraFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-xs leading-6 text-muted">
                <Check aria-hidden className="mt-1 size-3.5 shrink-0 text-accent-text" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="border-t border-line pt-4">
        <h5 className="text-[11px] font-medium tracking-[0.1em] text-faint uppercase">
          What you receive
        </h5>
        <ul className="mt-2.5 space-y-2">
          {item.receives.map((entry) => (
            <li key={entry} className="flex items-start gap-2.5 text-xs leading-6 text-muted">
              <Check aria-hidden className="mt-1 size-3.5 shrink-0 text-accent-text" />
              {entry}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-line pt-4">
        <h5 className="text-[11px] font-medium tracking-[0.1em] text-faint uppercase">Limits</h5>
        <ul className="mt-2.5 space-y-2">
          {item.limits.map((limit) => (
            <li key={limit} className="flex items-start gap-2.5 text-xs leading-6 text-muted">
              <Minus aria-hidden className="mt-1 size-3.5 shrink-0 text-faint" />
              {limit}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-line pt-4">
        <h5 className="text-[11px] font-medium tracking-[0.1em] text-faint uppercase">
          Not included
        </h5>
        <ul className="mt-2.5 space-y-2">
          {item.excludes.map((entry) => (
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

/** Services page pricing packages grid. */
export async function PackagesSection() {
  const packages = await getPublicPackages();

  return (
    <section id="packages" className="mt-10 scroll-mt-24 md:mt-14">
      <Container>
        <div className="grid gap-3 md:grid-cols-2 md:items-end md:gap-4">
          <div>
            <Eyebrow>Packages</Eyebrow>
            <h2 className="mt-2.5 max-w-[520px] font-serif text-[clamp(1.5rem,3.2vw,2.3rem)] leading-[1.15] text-fg">
              Clear starting prices for common website projects.
            </h2>
          </div>
          <p className="text-sm leading-6 text-muted md:max-w-[380px] md:justify-self-end md:text-right">
            Pick a package as a starting point. Every project gets a written quote that
            confirms the pages, features, timeline and number of revision rounds.
          </p>
        </div>

        {packages.length === 0 ? (
          <p className="mt-8 rounded-card border border-line bg-veil px-5 py-8 text-center text-sm text-muted">
            Packages are being updated. Get in touch for a current quote.
          </p>
        ) : null}

        <div className="mt-stack grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {packages.map((item, index) => (
            <Reveal key={item.id} delay={(index % 3) * 70} className="h-full">
              <article
                className={cn(
                  "flex h-full flex-col rounded-card border bg-veil p-4 md:p-6",
                  item.highlighted ? "border-accent/70 shadow-card" : "border-line",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-xl text-fg">
                    <Link
                      href={`/services/${item.serviceSlug}`}
                      className="transition-colors duration-200 hover:text-accent-text"
                    >
                      {item.name}
                    </Link>
                  </h3>
                  {item.highlighted ? (
                    <span className="rounded-pill bg-accent-soft px-3 py-1 text-[11px] font-medium tracking-[0.08em] text-accent-text uppercase">
                      Popular
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-xs leading-5 text-muted md:text-sm md:leading-6">
                  {item.description}
                </p>

                <p className="mt-3 font-serif text-2xl leading-tight text-fg md:mt-4">
                  {item.custom ? (
                    item.priceNgn
                  ) : (
                    <>
                      {item.from ? "From " : ""}
                      {item.priceNgn}
                      <span className="ml-2 text-base text-muted">/ {item.priceUsd}</span>
                    </>
                  )}
                </p>
                <p className="mt-1 text-xs text-faint">
                  {item.custom ? "Priced after a discovery call" : "Starting price"}
                </p>

                <div className="mt-4 flex-1 md:mt-5">
                  <ul className="space-y-1.5 md:space-y-2">
                    {item.features.slice(0, HEADLINE_FEATURES).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-xs leading-5 text-muted md:text-sm md:leading-6"
                      >
                        <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-accent-text md:mt-1" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <details className="group mt-4 border-t border-line pt-4 md:mt-5 md:pt-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-0.5 text-xs font-medium text-accent-text md:text-sm [&::-webkit-details-marker]:hidden">
                      More inclusions, limits and exclusions
                      <ChevronDown
                        aria-hidden
                        className="size-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                      />
                    </summary>
                    <div className="mt-4">
                      <PackageDetails item={item} />
                    </div>
                  </details>
                </div>

                <ButtonLink
                  href={`/contact?service=${item.serviceSlug}`}
                  variant={item.highlighted ? "primary" : "secondary"}
                  className="mt-4 md:mt-5"
                  fullWidth
                >
                  Request a quote
                  <ArrowRight aria-hidden className="size-4" />
                </ButtonLink>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
