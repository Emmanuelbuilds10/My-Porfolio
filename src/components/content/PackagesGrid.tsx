"use client";

import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Clock } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  usePricingCurrency,
  type Currency,
} from "@/components/content/PricingCurrency";
import type { Package } from "@/lib/services";
import { cn } from "@/lib/utils";

const HEADLINE_FEATURES = 3;

const CURRENCIES: { value: Currency; symbol: string; label: string }[] = [
  { value: "ngn", symbol: "₦", label: "Naira" },
  { value: "usd", symbol: "$", label: "Dollar" },
];

function priceLabel(item: Package, currency: Currency): string {
  if (item.custom) return item.priceNgn || "Custom quote";
  const price = currency === "ngn" ? item.priceNgn : item.priceUsd;
  return `${item.from ? "From " : ""}${price}`;
}

/** All remaining lines for the collapsible More details section. */
function detailLines(item: Package): string[] {
  return [
    ...item.features.slice(HEADLINE_FEATURES),
    ...item.receives,
    ...item.limits,
    ...item.excludes,
  ];
}

/** Package cards with the shared ₦ / $ toggle. Defaults to Naira. */
export function PackagesGrid({ packages }: { packages: Package[] }) {
  const { currency, setCurrency } = usePricingCurrency();

  return (
    <>
      <div className="mt-6 flex justify-end">
        <div
          role="group"
          aria-label="Show prices in"
          className="inline-flex rounded-pill border border-line bg-veil p-1"
        >
          {CURRENCIES.map((option) => {
            const active = currency === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setCurrency(option.value)}
                aria-pressed={active}
                className={cn(
                  "inline-flex items-center gap-2 rounded-pill px-4 py-1.5 text-xs font-medium transition-colors duration-200",
                  active
                    ? "bg-accent-fill text-on-accent"
                    : "text-muted hover:text-fg",
                )}
              >
                <span aria-hidden className="font-serif text-sm">
                  {option.symbol}
                </span>
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
        {packages.map((item, index) => {
          const details = detailLines(item);
          const serviceHref = item.serviceSlug
            ? `/services/${item.serviceSlug}`
            : "/services";
          const quoteHref = item.serviceSlug
            ? `/contact?service=${item.serviceSlug}`
            : "/contact";

          return (
            <Reveal key={item.id} delay={(index % 3) * 70} className="h-full">
              <article
                className={cn(
                  "flex h-full flex-col rounded-card border p-5 md:p-6",
                  item.highlighted
                    ? "border-accent bg-veil shadow-accent ring-1 ring-accent/30"
                    : "border-line bg-veil",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-xl text-fg">
                    <Link
                      href={serviceHref}
                      className="transition-colors duration-200 hover:text-accent-text"
                    >
                      {item.name}
                    </Link>
                  </h3>
                  {item.highlighted ? (
                    <span className="shrink-0 rounded-pill bg-accent-fill px-3 py-1 text-[11px] font-medium tracking-[0.08em] text-on-accent uppercase">
                      Popular
                    </span>
                  ) : null}
                </div>

                <p className="mt-2 text-xs leading-5 text-muted md:text-sm md:leading-6">
                  {item.description}
                </p>

                <p className="mt-4 font-serif text-2xl leading-tight text-fg">
                  {priceLabel(item, currency)}
                </p>
                <p className="mt-1 text-xs text-faint">
                  {item.custom ? "Priced after a discovery call" : "Starting price"}
                </p>

                <div className="mt-4 flex-1">
                  <ul className="space-y-2">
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

                  {details.length > 0 ? (
                    <details className="group mt-4 border-t border-line pt-4">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-0.5 text-xs font-medium text-accent-text md:text-sm [&::-webkit-details-marker]:hidden">
                        More details
                        <ChevronDown
                          aria-hidden
                          className="size-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                        />
                      </summary>
                      <ul className="mt-3 space-y-1.5">
                        {details.map((line) => (
                          <li
                            key={line}
                            className="flex items-start gap-2.5 text-xs leading-5 text-muted"
                          >
                            <Check aria-hidden className="mt-0.5 size-3 shrink-0 text-accent-text" />
                            {line}
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : null}
                </div>

                <p className="mt-4 flex items-center gap-2 text-xs text-muted">
                  <Clock aria-hidden className="size-3.5 shrink-0 text-accent-text" />
                  <span>
                    Delivery:{" "}
                    <span className="font-medium text-fg">
                      {item.delivery || "Set in quote"}
                    </span>
                  </span>
                </p>

                <ButtonLink
                  href={quoteHref}
                  variant={item.highlighted ? "primary" : "secondary"}
                  className="mt-4"
                  fullWidth
                >
                  Request a quote
                  <ArrowRight aria-hidden className="size-4" />
                </ButtonLink>
              </article>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
