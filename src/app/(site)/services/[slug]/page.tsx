import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/content/ServiceIcon";
import { JsonLd } from "@/components/content/JsonLd";
import { getPublicServices } from "@/lib/catalog";
import { getSiteSettings } from "@/lib/queries";
import { defaultOgImage } from "@/lib/seo";
import { site, whatsappUrl } from "@/lib/site";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/structured-data";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 300;

export async function generateStaticParams() {
  const services = await getPublicServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = (await getPublicServices()).find((item) => item.slug === slug);

  if (!service) {
    return { title: "Service not found", robots: { index: false, follow: false } };
  }

  const path = `/services/${service.slug}`;
  return {
    title: service.title,
    description: service.tagline,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title: `${service.title} — ${site.name}`,
      description: service.tagline,
      url: path,
      images: [defaultOgImage],
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const [services, settings] = await Promise.all([getPublicServices(), getSiteSettings()]);
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const otherServices = services.filter((item) => item.slug !== service.slug);
  const whatsappNumber = settings?.whatsappNumber || site.whatsappNumber;

  return (
    <article className="pb-section">
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      <Container>
        <div className="max-w-[760px] pt-12 md:pt-16">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-accent-text"
          >
            <ArrowLeft aria-hidden className="size-4" />
            All services
          </Link>

          <span className="mt-8 grid size-12 place-items-center rounded-card bg-accent-soft text-accent-text">
            <ServiceIcon name={service.icon} className="size-5" />
          </span>
          <Eyebrow className="mt-5">Service</Eyebrow>
          <h1 className="mt-4 font-serif text-[clamp(1.9rem,4.5vw,3rem)] leading-[1.1] text-fg">
            {service.title}
          </h1>
          <p className="mt-5 text-base leading-8 text-muted">{service.tagline}</p>

          {service.slug === "booking-systems" ? (
            <div className="mt-6 rounded-card border border-accent/40 bg-accent-soft px-4 py-3 text-sm leading-6 text-body">
              Online booking is also available as an add-on to the{" "}
              <Link
                href="/services#packages"
                className="font-medium text-accent-text underline underline-offset-2 transition-colors hover:text-fg"
              >
                Business Website package
              </Link>
              . See the add-ons table for the booking add-on price.
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={`/contact?service=${service.slug}`} size="lg">
              Request a quote
              <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
            <ButtonLink
              href={whatsappUrl(`Hi Emmanuel, I would like to ask about ${service.title}.`, whatsappNumber)}
              size="lg"
              variant="secondary"
            >
              <MessageCircle aria-hidden className="size-4" />
              Chat on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </Container>

      <Container className="mt-12">
        <div className="grid gap-card md:grid-cols-2">
          <Reveal>
            <section className="h-full rounded-card border border-line bg-veil p-6 md:p-8">
              <h2 className="text-xs font-medium tracking-[0.12em] text-accent-text uppercase">
                What it is
              </h2>
              <p className="mt-4 text-[15px] leading-8 text-body">{service.what}</p>
            </section>
          </Reveal>
          <Reveal delay={80}>
            <section className="h-full rounded-card border border-line bg-veil p-6 md:p-8">
              <h2 className="text-xs font-medium tracking-[0.12em] text-accent-text uppercase">
                Who needs it
              </h2>
              <p className="mt-4 text-[15px] leading-8 text-body">{service.who}</p>
            </section>
          </Reveal>
          <Reveal delay={120}>
            <section className="h-full rounded-card border border-line bg-veil p-6 md:p-8">
              <h2 className="text-xs font-medium tracking-[0.12em] text-accent-text uppercase">
                What is included
              </h2>
              <ul className="mt-4 space-y-3">
                {service.included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-7 text-muted">
                    <Check aria-hidden className="mt-1.5 size-3.5 shrink-0 text-accent-text" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
          <Reveal delay={160}>
            <section className="h-full rounded-card border border-line bg-veil p-6 md:p-8">
              <h2 className="text-xs font-medium tracking-[0.12em] text-accent-text uppercase">
                What you receive
              </h2>
              <ul className="mt-4 space-y-3">
                {service.receives.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-7 text-muted">
                    <Check aria-hidden className="mt-1.5 size-3.5 shrink-0 text-accent-text" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>

        <p className="mt-6 text-xs leading-6 text-faint">
          Final scope, price, timeline and revision rounds are confirmed in a written quote
          before any work starts. Extra features, integrations, hosting and domains may cost
          extra.
        </p>
      </Container>

      <Container className="mt-section">
        <h2 className="font-serif text-2xl text-fg">Other services</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {otherServices.map((item) => (
            <Link
              key={item.slug}
              href={`/services/${item.slug}`}
              className="group flex items-start gap-3 rounded-card border border-line bg-veil p-4 transition-colors duration-200 hover:border-accent/60"
            >
              <ServiceIcon name={item.icon} className="mt-0.5 size-4 shrink-0 text-accent-text" />
              <span className="text-sm leading-6 text-fg transition-colors group-hover:text-accent-text">
                {item.title}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <ButtonLink href="/services" variant="secondary">
            Back to all services
          </ButtonLink>
          <ButtonLink href="/contact">Start a Project</ButtonLink>
        </div>
      </Container>
    </article>
  );
}
