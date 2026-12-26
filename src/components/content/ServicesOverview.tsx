import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/content/ServiceIcon";
import { startingPrice } from "@/lib/services";
import { site } from "@/lib/site";

const HOME_SERVICES = [
  {
    title: "Landing Pages",
    line: "One focused page to present an offer and collect enquiries.",
    price: "From ₦90,000",
    href: "/services/landing-pages",
    icon: "mouse-pointer-click",
  },
  {
    title: "Business Websites",
    line: "A professional website that explains your services and wins trust.",
    price: "From ₦150,000",
    href: "/services/business-website-design",
    icon: "layout",
  },
  {
    title: "E-commerce Websites",
    line: "An online store that makes browsing and buying simple.",
    price: "From ₦600,000",
    href: "/services/ecommerce-websites",
    icon: "shopping-bag",
  },
  {
    title: "Website Redesign",
    line: "A fresh design built on your existing content and domain.",
    price: "From ₦200,000",
    href: "/services/website-redesign",
    icon: "refresh-cw",
  },
  {
    title: "Booking and Custom Web Apps",
    line: "Online booking, dashboards and tools built for how you work.",
    price: "From ₦150,000",
    href: "/services/booking-systems",
    icon: "calendar-check",
  },
  {
    title: "Website Care",
    line: "Ongoing updates and checks to keep your site running well.",
    price: "From ₦20,000",
    href: "/services/website-maintenance",
    icon: "life-buoy",
  },
] as const;

/** Homepage services overview: six short cards linking to service detail pages. */
export function ServicesOverview() {
  const startingLabel = startingPrice.label;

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

        <div className="mt-stack grid gap-4 sm:grid-cols-2 sm:gap-card lg:grid-cols-3">
          {HOME_SERVICES.map((service, index) => (
            <Reveal key={service.href} delay={(index % 3) * 70} className="h-full">
              <article className="group relative flex h-full flex-col rounded-card border border-line bg-veil p-5 transition-[border-color,transform] duration-300 ease-out-soft hover:-translate-y-1 hover:border-accent/60 motion-reduce:hover:translate-y-0 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-card bg-accent-soft text-accent-text sm:size-11">
                    <ServiceIcon name={service.icon} className="size-5" />
                  </span>
                  <h3 className="mt-0.5 font-serif text-base leading-snug text-fg transition-colors duration-200 group-hover:text-accent-text sm:text-[17px]">
                    <Link
                      href={service.href}
                      className="after:absolute after:inset-0 after:content-['']"
                    >
                      {service.title}
                    </Link>
                  </h3>
                </div>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted">{service.line}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-text">
                  {service.price}
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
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
