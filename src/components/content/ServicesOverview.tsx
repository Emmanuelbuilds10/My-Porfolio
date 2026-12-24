import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/content/ServiceIcon";
import { getPublicPackages, getPublicServices } from "@/lib/catalog";
import { site } from "@/lib/site";

/** Homepage services overview: every service links to its detail page. */
export async function ServicesOverview() {
  const [services, packages] = await Promise.all([getPublicServices(), getPublicPackages()]);
  if (services.length === 0) return null;
  const startingPackage = packages.find((item) => !item.custom && item.priceNgn);
  const startingLabel = startingPackage
    ? `${startingPackage.priceNgn} / ${startingPackage.priceUsd}`
    : null;

  return (
    <section id="services" className="mt-section scroll-mt-24">
      <Container>
        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <div>
            <Eyebrow>{site.servicesEyebrow}</Eyebrow>
            <h2 className="mt-4 max-w-[520px] font-serif text-[clamp(1.6rem,3.2vw,2.3rem)] leading-[1.15] text-fg">
              Websites and support built around your business.
            </h2>
          </div>
          <p className="text-sm leading-7 text-muted md:max-w-[380px] md:justify-self-end md:pt-2 md:text-right">
            From a simple starter site to an online store or custom web app, choose the
            help you need now and add more later.
          </p>
        </div>

        <div className="mt-stack grid gap-4 sm:grid-cols-2 sm:gap-card lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 4) * 70} className="h-full">
              <article className="group relative flex h-full flex-col rounded-card border border-line bg-veil p-5 transition-[border-color,transform] duration-300 ease-out-soft hover:-translate-y-1 hover:border-accent/60 motion-reduce:hover:translate-y-0 sm:p-6">
                <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-0">
                  <span className="grid size-10 shrink-0 place-items-center rounded-card bg-accent-soft text-accent-text sm:size-11">
                    <ServiceIcon name={service.icon} className="size-5" />
                  </span>
                  <h3 className="font-serif text-base leading-snug text-fg transition-colors duration-200 group-hover:text-accent-text sm:mt-4 sm:text-[17px]">
                    <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0 after:content-['']">
                      {service.title}
                    </Link>
                  </h3>
                  <ArrowRight
                    aria-hidden
                    className="ml-auto size-4 shrink-0 text-faint transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:text-accent-text sm:hidden"
                  />
                </div>
                <p className="mt-2 text-xs leading-6 text-muted sm:mt-2 sm:flex-1 sm:text-sm sm:leading-relaxed">
                  {service.tagline}
                </p>
                <span className="mt-4 hidden items-center gap-1.5 text-xs font-medium text-accent-text sm:inline-flex">
                  Learn more
                  <ArrowRight aria-hidden className="size-3.5" />
                  <span className="sr-only"> about {service.title}</span>
                </span>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          {startingLabel ? (
            <p className="text-sm text-muted">
              Projects start from <span className="font-medium text-fg">{startingLabel}</span>.
              Every quote confirms the exact scope and price.
            </p>
          ) : null}
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent-text"
          >
            See all services and pricing
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
