import type { Metadata } from "next";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageHero } from "@/components/ui/PageHero";
import { PackagesSection } from "@/components/content/PackagesSection";
import { CarePlans } from "@/components/content/CarePlans";
import { PricingCurrencyProvider } from "@/components/content/PricingCurrency";
import { FinalCta } from "@/components/content/FinalCta";
import { HERO_ART } from "@/lib/hero-image";
import { pageOpenGraph } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: site.servicesHeroSubtitle,
  alternates: { canonical: "/services" },
  openGraph: pageOpenGraph("Services", site.servicesHeroSubtitle, "/services"),
};

/** Shared exclusions that apply to every project package. */
const NOT_INCLUDED = [
  "Hosting, domain names and paid third-party tools",
  "Content writing, photography and logo design",
  "Extra pages, features or integrations outside the agreed scope",
  "Ongoing work after launch unless agreed in a care plan or quote",
];

/** Shared terms and policies shown in expandable cards. */
const GOOD_TO_KNOW: { title: string; paragraphs?: string[]; items?: string[] }[] = [
  {
    title: "Quotes and scope",
    paragraphs: [
      "Final scope, price, timeline and revision rounds are confirmed in a written quote before any work starts. Extra features, integrations, hosting and domains may cost extra.",
    ],
  },
  {
    title: "Not included",
    items: NOT_INCLUDED,
  },
  {
    title: "Care plans",
    paragraphs: [
      "Care plans cover the work listed in each plan. Extra work outside a plan is quoted before it starts. Plans are monthly and can be cancelled with notice.",
    ],
  },
];

/**
 * Services page: packages first, then care plans, shared terms and a closing
 * call to action. Every quote button opens the contact form with the right
 * service already selected.
 */
export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Services"
        subtitle={site.servicesHeroSubtitle}
        imageUrl={HERO_ART.projects}
        priority
        compact
        action={
          <ButtonLink href="/contact" size="lg">
            Start a Project
            <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
        }
      />

      <PricingCurrencyProvider>
        <PackagesSection />
        <CarePlans />
      </PricingCurrencyProvider>

      <Container className="mt-10 md:mt-14">
        <div className="max-w-[620px]">
          <Eyebrow>Good to know</Eyebrow>
          <h2 className="mt-2.5 font-serif text-[clamp(1.5rem,3.2vw,2.3rem)] leading-[1.15] text-fg">
            Quotes, scope and what is not included.
          </h2>
        </div>

        <div className="mt-stack grid gap-3 md:grid-cols-3 md:items-start md:gap-4">
          {GOOD_TO_KNOW.map((item) => (
            <details
              key={item.title}
              className="group h-fit rounded-card border border-line bg-veil"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 text-base text-fg [&::-webkit-details-marker]:hidden">
                <span className="font-serif">{item.title}</span>
                <ChevronDown
                  aria-hidden
                  className="size-4 shrink-0 text-faint transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <div className="space-y-2 border-t border-line px-4 py-3 text-xs leading-6 text-muted">
                {item.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {item.items ? (
                  <ul className="space-y-2">
                    {item.items.map((entry) => (
                      <li key={entry} className="flex items-start gap-2">
                        <Check aria-hidden className="mt-1 size-3 shrink-0 text-faint" />
                        {entry}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      </Container>

      <FinalCta />
    </>
  );
}
