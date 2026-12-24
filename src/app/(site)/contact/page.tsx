import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryForm } from "@/components/content/EnquiryForm";
import { HERO_ART } from "@/lib/hero-image";
import { firstParam } from "@/lib/pagination";
import { getSiteSettings } from "@/lib/queries";
import { getPublicServices } from "@/lib/catalog";
import { pageOpenGraph } from "@/lib/seo";
import { site, whatsappUrl } from "@/lib/site";

const DESCRIPTION =
  "Tell Emmanuel Builds about your website project. Send an enquiry, message on WhatsApp or email directly.";

export const metadata: Metadata = {
  title: "Contact",
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: pageOpenGraph("Contact", DESCRIPTION, "/contact"),
};

const STEPS = [
  {
    title: "I read your enquiry",
    description: "I look at your goals, the service you need and any details you shared.",
  },
  {
    title: "We talk it through",
    description: "We have a short call or chat to answer questions and agree the scope.",
  },
  {
    title: "You get a written quote",
    description: "You receive a clear quote with the pages, features, timeline and revision rounds.",
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const defaultService = firstParam(params.service).trim();
  const [settings, services] = await Promise.all([getSiteSettings(), getPublicServices()]);

  const email = settings?.email || site.email;
  const location = settings?.location || site.location;
  const phone = settings?.phone || site.phone;
  const whatsappNumber = settings?.whatsappNumber || site.whatsappNumber;
  const whatsappDisplay = whatsappNumber.startsWith("+")
    ? whatsappNumber
    : `+${whatsappNumber}`;
  const phoneHref = `tel:${phone.replace(/\s+/g, "")}`;
  const whatsappHref = whatsappUrl(
    "Hi Emmanuel, I would like to talk about a website project.",
    whatsappNumber,
  );
  const serviceOptions = services.map((service) => ({
    slug: service.slug,
    title: service.title,
  }));

  return (
    <>
      <PageHero
        title="Contact"
        subtitle="Tell me about your project. I will reply with clear next steps."
        imageUrl={HERO_ART.projects}
        priority
      />

      <Container className="mt-section pb-section">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          {/* ---- Direct contact details ---- */}
          <div>
            <Eyebrow>{site.contactEyebrow}</Eyebrow>
            <h2 className="mt-4 font-serif text-[clamp(1.8rem,3.6vw,2.5rem)] leading-[1.12] text-fg">
              {site.contactTitle}
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-muted">{site.contactBody}</p>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-card border border-line bg-veil p-5">
                <dt className="flex items-center gap-2 text-xs font-medium tracking-[0.1em] text-faint uppercase">
                  <Mail aria-hidden className="size-4 text-accent-text" />
                  Email
                </dt>
                <dd className="mt-2 text-sm break-all text-fg">
                  <a href={`mailto:${email}`} className="transition-colors hover:text-accent-text">
                    {email}
                  </a>
                </dd>
              </div>

              <div className="rounded-card border border-line bg-veil p-5">
                <dt className="flex items-center gap-2 text-xs font-medium tracking-[0.1em] text-faint uppercase">
                  <MessageCircle aria-hidden className="size-4 text-accent-text" />
                  WhatsApp
                </dt>
                <dd className="mt-2 text-sm text-fg">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="transition-colors hover:text-accent-text"
                  >
                    {whatsappDisplay}
                  </a>
                </dd>
              </div>

              <div className="rounded-card border border-line bg-veil p-5">
                <dt className="flex items-center gap-2 text-xs font-medium tracking-[0.1em] text-faint uppercase">
                  <Phone aria-hidden className="size-4 text-accent-text" />
                  Phone
                </dt>
                <dd className="mt-2 text-sm text-fg">
                  <a href={phoneHref} className="transition-colors hover:text-accent-text">
                    {phone}
                  </a>
                </dd>
              </div>

              {location ? (
                <div className="rounded-card border border-line bg-veil p-5">
                  <dt className="flex items-center gap-2 text-xs font-medium tracking-[0.1em] text-faint uppercase">
                    <MapPin aria-hidden className="size-4 text-accent-text" />
                    Based in
                  </dt>
                  <dd className="mt-2 text-sm text-fg">{location}</dd>
                </div>
              ) : null}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={whatsappHref} variant="secondary">
                <MessageCircle aria-hidden className="size-4" />
                Message on WhatsApp
              </ButtonLink>
            </div>

            <p className="mt-4 text-xs leading-6 text-faint">
              Prefer to talk first? Message me on WhatsApp or use the form. Sending an
              enquiry does not commit you to anything.
            </p>

            <section className="mt-10" aria-labelledby="what-happens-next">
              <h3 id="what-happens-next" className="font-serif text-lg text-fg">
                What happens next
              </h3>
              <ol className="mt-4 space-y-4">
                {STEPS.map((step, index) => (
                  <li key={step.title} className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className="grid size-7 shrink-0 place-items-center rounded-pill bg-accent-soft font-serif text-xs text-accent-text"
                    >
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-fg">{step.title}</p>
                      <p className="mt-1 text-xs leading-6 text-muted">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* ---- Enquiry form ---- */}
          <Reveal>
            <div>
              <h2 className="font-serif text-2xl text-fg">Project enquiry</h2>
              <p className="mt-2 text-sm leading-7 text-muted">
                Fields marked with <span className="text-accent-text">*</span> are required.
                The more you tell me, the more useful my first reply will be.
              </p>
              <div className="mt-6">
                <EnquiryForm
                  key={defaultService}
                  services={serviceOptions}
                  defaultService={defaultService}
                  whatsappHref={whatsappHref}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </>
  );
}
