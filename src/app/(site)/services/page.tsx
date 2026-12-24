import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/content/ServiceIcon";
import { PackagesSection } from "@/components/content/PackagesSection";
import { CarePlans } from "@/components/content/CarePlans";
import { FinalCta } from "@/components/content/FinalCta";
import { HERO_ART } from "@/lib/hero-image";
import { getPublicServices } from "@/lib/catalog";
import { pageOpenGraph } from "@/lib/seo";
import { pricingNote } from "@/lib/services";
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
      pricingNote,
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
      "Prices are starting points and are confirmed in your quote.",
    ],
  },
];

/**
 * Services page: all services at a glance, then the website packages,
 * care plans, shared terms and a closing call to action. Every quote button
 * opens the contact form with the right service already selected.
 */
export default async function ServicesPage() {
  const services = await getPublicServices();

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

      <Container className="mt-10 md:mt-14">
        <div className="grid gap-3 md:grid-cols-2 md:items-end md:gap-4">
          <div>
            <Eyebrow>{site.servicesEyebrow}</Eyebrow>
            <h2 className="mt-2.5 max-w-[560px] font-serif text-[clamp(1.5rem,3.2vw,2.3rem)] leading-[1.15] text-fg">
              Websites and support built around your business.
            </h2>
          </div>
          <p className="text-sm leading-6 text-muted md:max-w-[400px] md:justify-self-end md:text-right">
            Pick the service that fits your needs, or get in touch and I will help you
            choose.
          </p>
        </div>

        {services.length === 0 ? (
          <p className="mt-8 rounded-card border border-line bg-veil px-5 py-8 text-center text-sm text-muted">
            Services are being updated. Please get in touch and I will tell you how I can help.
          </p>
        ) : null}

        {/* Mobile: compact expandable list keeps the page short. */}
        <ul className="mt-stack space-y-3 lg:hidden">
          {services.map((service) => (
            <li key={service.slug}>
              <details className="group rounded-card border border-line bg-veil">
                <summary className="flex cursor-pointer list-none items-center gap-3 p-4 [&::-webkit-details-marker]:hidden">
                  <span className="grid size-10 shrink-0 place-items-center rounded-card bg-accent-soft text-accent-text">
                    <ServiceIcon name={service.icon} className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-base leading-snug text-fg">
                      {service.title}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-muted">
                      {service.tagline}
                    </span>
                  </span>
                  <ChevronDown
                    aria-hidden
                    className="size-4 shrink-0 text-faint transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <div className="border-t border-line p-4 pt-3">
                  <ul className="space-y-1.5">
                    {service.included.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs leading-5 text-muted">
                        <Check aria-hidden className="mt-0.5 size-3 shrink-0 text-accent-text" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                    <ButtonLink
                      href={`/contact?service=${service.slug}`}
                      variant="secondary"
                      size="sm"
                    >
                      Request a quote
                    </ButtonLink>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-xs text-faint transition-colors hover:text-accent-text"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ul>

        {/* Desktop: four-column service cards. */}
        <div className="mt-stack hidden lg:block">
          <div className="grid gap-4 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 4) * 60} className="h-full">
              <article className="flex h-full flex-col rounded-card border border-line bg-veil p-5">
                <div className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-card bg-accent-soft text-accent-text">
                    <ServiceIcon name={service.icon} className="size-5" />
                  </span>
                  <h3 className="font-serif text-[17px] leading-snug text-fg">
                    <Link
                      href={`/services/${service.slug}`}
                      className="transition-colors duration-200 hover:text-accent-text"
                    >
                      {service.title}
                    </Link>
                  </h3>
                </div>

                <p className="mt-3 text-xs leading-5 text-muted">{service.tagline}</p>

                <ul className="mt-3 space-y-1.5">
                  {service.included.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs leading-5 text-muted">
                      <Check aria-hidden className="mt-0.5 size-3 shrink-0 text-accent-text" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-4">
                  <ButtonLink
                    href={`/contact?service=${service.slug}`}
                    variant="secondary"
                    size="sm"
                  >
                    Request a quote
                  </ButtonLink>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-xs text-faint transition-colors hover:text-accent-text"
                  >
                    Details
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
          </div>
        </div>
      </Container>

      <PackagesSection />
      <CarePlans />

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
