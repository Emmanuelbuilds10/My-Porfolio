import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code, LifeBuoy, Mail, MessageCircle, Palette } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { FactCard } from "@/components/content/FactCard";
import { JsonLd } from "@/components/content/JsonLd";
import { getFacts, getSiteSettings } from "@/lib/queries";
import { aboutPageJsonLd } from "@/lib/structured-data";
import { pageOpenGraph } from "@/lib/seo";
import { site, whatsappUrl } from "@/lib/site";

const DESCRIPTION =
  "About Emmanuel Builds — an independent web design and development business helping small and growing businesses build a stronger online presence.";

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: pageOpenGraph("About", DESCRIPTION, "/about"),
};

const HELP = [
  {
    icon: Palette,
    title: "Design",
    description:
      "Clear layouts and thoughtful visuals that make your business look professional and help visitors find what they need.",
    href: "/services/business-website-design",
    linkLabel: "Website design",
  },
  {
    icon: Code,
    title: "Development",
    description:
      "Fast, responsive websites and web apps built with modern tools, tested on phones, tablets and computers.",
    href: "/services/multi-page-websites",
    linkLabel: "Website development",
  },
  {
    icon: LifeBuoy,
    title: "Support",
    description:
      "Help after launch, from small content changes to ongoing care plans that keep your site updated and secure.",
    href: "/services/website-maintenance",
    linkLabel: "Website care",
  },
];

/**
 * About page. Identity, bio and facts come from the database when configured
 * and fall back to the business defaults in `site.ts`. The business sections
 * explain what Emmanuel Builds does and how to start a project.
 */
export default async function AboutPage() {
  const [settings, facts] = await Promise.all([getSiteSettings(), getFacts()]);

  const name = settings?.name ?? site.personName;
  const role = settings?.role ?? site.role;
  const location = settings?.location ?? null;
  const bioParagraphs = settings?.bioParagraphs?.length
    ? settings.bioParagraphs
    : site.aboutBio;
  const avatarUrl = settings?.avatarUrl ?? null;
  const email = settings?.email || site.email;
  const whatsappHref = whatsappUrl(
    "Hi Emmanuel, I would like to talk about a website project.",
    settings?.whatsappNumber || site.whatsappNumber,
  );

  return (
    <Container className="pb-section">
      <JsonLd data={aboutPageJsonLd(settings)} />
      <div className="max-w-[760px] pt-12 md:pt-16">
        <Reveal delay={0}>
          <div className="flex items-center gap-4">
            <Avatar
              src={avatarUrl}
              name={name}
              size="lg"
              className="transition-transform duration-300 ease-out-soft hover:scale-[1.03] motion-reduce:hover:scale-100"
            />
          </div>
        </Reveal>

        <Reveal delay={80}>
          <Eyebrow className="mt-6">{site.name}</Eyebrow>
          <h1 className="mt-3 font-serif text-[clamp(1.9rem,4vw,2.6rem)] leading-tight text-fg">
            {name}
          </h1>
          <p className="mt-2 text-sm text-muted">
            {role}
            {location ? ` · ${location}` : ""}
          </p>
        </Reveal>

        <div className="mt-8 space-y-5">
          {bioParagraphs.map((paragraph, index) => (
            <Reveal key={index} delay={120 + Math.min(index, 3) * 60}>
              <p className="text-[15px] leading-7 text-muted">{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={240}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/contact">
              Start a Project
              <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              View services
            </ButtonLink>
          </div>
        </Reveal>
      </div>

      {/* ---- What the business does ---- */}
      <section className="mt-section" aria-labelledby="how-i-can-help">
        <Eyebrow>What I do</Eyebrow>
        <h2 id="how-i-can-help" className="mt-4 font-serif text-[clamp(1.6rem,3vw,2rem)] text-fg">
          How I can help your business
        </h2>
        <div className="mt-6 grid gap-card md:grid-cols-3">
          {HELP.map((item, index) => (
            <Reveal key={item.title} delay={index * 80} className="h-full">
              <article className="flex h-full flex-col rounded-card border border-line bg-veil p-6">
                <span className="grid size-11 place-items-center rounded-card bg-accent-soft text-accent-text">
                  <item.icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 font-serif text-lg text-fg">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-7 text-muted">{item.description}</p>
                <Link
                  href={item.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-accent-text transition-colors hover:text-fg"
                >
                  {item.linkLabel}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {facts.length > 0 ? (
        <section className="mt-section">
          <h2 className="font-serif text-[clamp(1.6rem,3vw,2rem)] text-fg">A few facts</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact, index) => (
              <Reveal key={fact.id} delay={index * 70} className="h-full">
                <FactCard fact={fact} className="h-full" />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-section">
        <div className="rounded-card bg-panel px-6 py-14 text-center md:py-16">
          <h2 className="font-serif text-2xl text-fg md:text-[1.75rem]">
            {site.sayHelloTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-[440px] text-sm leading-relaxed text-muted">
            {site.sayHelloBody}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="/contact">
              Start a Project
              <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
            {whatsappHref ? (
              <ButtonLink href={whatsappHref} variant="secondary">
                <MessageCircle aria-hidden className="size-4" />
                WhatsApp
              </ButtonLink>
            ) : null}
            {email ? (
              <ButtonLink href={`mailto:${email}`} variant="secondary">
                <Mail aria-hidden className="size-4" />
                Email me
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </section>
    </Container>
  );
}
