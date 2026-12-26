import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/content/ServiceIcon";
import { getPublicAddons, getPublicCarePlans, getPublicPackages } from "@/lib/catalog";
import {
  startingPrice,
  type CarePlan,
  type Package,
} from "@/lib/services";
import type { Addon } from "@/lib/pricing";
import { site } from "@/lib/site";

type PriceSource =
  | { kind: "package"; id: string }
  | { kind: "addon"; id: string }
  | { kind: "care-plan"; id: string };

interface HomeService {
  title: string;
  line: string;
  href: string;
  icon: string;
  /** Where the "From ..." price comes from, so prices live in one place. */
  price: PriceSource;
}

const HOME_SERVICES: HomeService[] = [
  {
    title: "Landing Pages",
    line: "One focused page to present an offer and collect enquiries.",
    href: "/services/landing-pages",
    icon: "mouse-pointer-click",
    price: { kind: "package", id: "landing-page" },
  },
  {
    title: "Business Websites",
    line: "A professional website that explains your services and wins trust.",
    href: "/services/business-website-design",
    icon: "layout",
    price: { kind: "package", id: "starter-website" },
  },
  {
    title: "E-commerce Websites",
    line: "An online store that makes browsing and buying simple.",
    href: "/services/ecommerce-websites",
    icon: "shopping-bag",
    price: { kind: "package", id: "ecommerce-website" },
  },
  {
    title: "Website Redesign",
    line: "A fresh design built on your existing content and domain.",
    href: "/services/website-redesign",
    icon: "refresh-cw",
    price: { kind: "package", id: "website-redesign" },
  },
  {
    title: "Booking and Custom Web Apps",
    line: "Online booking, dashboards and tools built for how you work.",
    href: "/services/booking-systems",
    icon: "calendar-check",
    price: { kind: "addon", id: "booking-system" },
  },
  {
    title: "Website Care",
    line: "Ongoing updates and checks to keep your site running well.",
    href: "/services/website-maintenance",
    icon: "life-buoy",
    price: { kind: "care-plan", id: "basic-care" },
  },
];

/** Turn a package, add-on or care plan price into the card's "From ..." label. */
function priceLabel(
  source: PriceSource,
  packages: Package[],
  addons: Addon[],
  carePlans: CarePlan[],
): string | null {
  if (source.kind === "package") {
    const item = packages.find((entry) => entry.id === source.id);
    return item ? `From ${item.priceNgn}` : null;
  }
  if (source.kind === "addon") {
    const item = addons.find((entry) => entry.id === source.id);
    if (!item) return null;
    // Add-on prices are written like "from ₦150,000"; the card uses "From".
    return item.price.charAt(0).toUpperCase() + item.price.slice(1);
  }
  const plan = carePlans.find((entry) => entry.id === source.id);
  return plan ? `From ${plan.priceNgn}` : null;
}

/** Homepage services overview: six short cards linking to service detail pages. */
export async function ServicesOverview() {
  const [packages, addons, carePlans] = await Promise.all([
    getPublicPackages(),
    getPublicAddons(),
    getPublicCarePlans(),
  ]);

  const landingPackage = packages.find((item) => item.id === "landing-page");
  const startingLabel = landingPackage
    ? `${landingPackage.priceNgn} / ${landingPackage.priceUsd}`
    : startingPrice.label;

  const cards = HOME_SERVICES.map((service) => ({
    ...service,
    price: priceLabel(service.price, packages, addons, carePlans),
  }));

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
          {cards.map((service, index) => (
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
                {service.price ? (
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-text">
                    {service.price}
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                ) : null}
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
