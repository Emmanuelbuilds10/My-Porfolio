import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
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
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: site.servicesHeroSubtitle,
  alternates: { canonical: "/services" },
  openGraph: pageOpenGraph("Services", site.servicesHeroSubtitle, "/services"),
};

/**
 * Services page: all eight services at a glance, then the website packages,
 * care plans and a closing call to action. Every quote button opens the
 * contact form with the right service already selected.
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
      />

      <Container className="mt-section">
        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <div>
            <Eyebrow>{site.servicesEyebrow}</Eyebrow>
            <h2 className="mt-4 max-w-[560px] font-serif text-[clamp(1.7rem,3.4vw,2.4rem)] leading-[1.15] text-fg">
              Websites and support built around your business.
            </h2>
          </div>
          <p className="text-sm leading-7 text-muted md:max-w-[400px] md:justify-self-end md:pt-2 md:text-right">
            {site.description} Pick the service that fits your needs, or get in touch and I
            will help you choose.
          </p>
        </div>

        {services.length === 0 ? (
          <p className="mt-stack rounded-card border border-line bg-veil px-5 py-8 text-center text-sm text-muted">
            Services are being updated. Please get in touch and I will tell you how I can help.
          </p>
        ) : null}

        <nav aria-label="Services on this page" className="mt-8 flex flex-wrap gap-2">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`#${service.slug}`}
              className="rounded-pill border border-line-strong px-3.5 py-2 text-xs text-muted transition-colors duration-200 hover:border-accent hover:text-accent-text"
            >
              {service.shortTitle}
            </Link>
          ))}
        </nav>

        <div className="mt-stack grid gap-card md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 2) * 60} className="h-full">
              <article
                id={service.slug}
                className="flex h-full scroll-mt-24 flex-col rounded-card border border-line bg-veil p-6 md:p-7"
              >
                <div className="flex items-start gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-card bg-accent-soft text-accent-text">
                    <ServiceIcon name={service.icon} className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-[clamp(1.25rem,2vw,1.45rem)] leading-snug text-fg">
                      <Link
                        href={`/services/${service.slug}`}
                        className="transition-colors duration-200 hover:text-accent-text"
                      >
                        {service.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-muted">{service.tagline}</p>
                  </div>
                </div>

                <div className="mt-5 flex-1">
                  <h4 className="text-[11px] font-medium tracking-[0.1em] text-accent-text uppercase">
                    Key inclusions
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {service.included.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-muted">
                        <Check aria-hidden className="mt-1 size-3.5 shrink-0 text-accent-text" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-5">
                  <ButtonLink href={`/contact?service=${service.slug}`}>
                    Request a quote
                    <ArrowRight aria-hidden className="size-4" />
                  </ButtonLink>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-xs text-faint transition-colors hover:text-accent-text"
                  >
                    Read full service details
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>

      <PackagesSection />
      <CarePlans />
      <FinalCta />
    </>
  );
}
