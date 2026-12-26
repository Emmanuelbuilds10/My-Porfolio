import Image from "next/image";
import { ArrowRight, Check, Play } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { getSiteSettings } from "@/lib/queries";
import { footerWordmark, site } from "@/lib/site";

/**
 * The hero portrait. The site_settings avatar (the same one the "About" section
 * uses) wins; `/images/portrait.svg` ships with the repo as a fallback so the
 * hero is never a broken image.
 */
const PORTRAIT = "/images/portrait.svg";

const HERO_POINTS = [
  "Clear quotes before work starts",
  "Works on phones, tablets and computers",
  "Support after launch",
];

/**
 * Landing hero: positioning headline on the left, the portrait in the middle,
 * the supporting paragraph and the two calls to action on the right, closed by
 * the oversized solid wordmark.
 *
 * The wordmark is decorative repetition of the name — the `h1` carries the real
 * page heading. It stays "Emmanuel" because the full business name is too long
 * to span the container edge to edge.
 */
export async function PortfolioHero() {
  const settings = await getSiteSettings();
  const avatarUrl = settings?.avatarUrl ?? null;
  return (
    <section className="relative isolate overflow-hidden pt-10 md:pt-16">
      <Container>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-8">
          {/* ---- Positioning headline ---- */}
          <div className="animate-fade-up order-1 lg:pt-6">
            <Eyebrow>{site.availabilityLabel}</Eyebrow>
            <h1 className="mt-4 font-serif text-[clamp(2rem,4vw,3.1rem)] leading-[1.08] text-fg">
              {site.heroTitle}
            </h1>
          </div>

          {/* ---- Portrait ---- */}
          <div className="animate-fade-up relative order-2 mx-auto w-full max-w-[300px] [animation-delay:120ms] sm:max-w-[380px] lg:max-w-[420px]">
            <div className="animate-float relative aspect-square">
              <div
                aria-hidden
                className="animate-pulse-glow absolute inset-0 rounded-pill bg-[radial-gradient(70%_70%_at_50%_38%,var(--color-accent-veil),transparent_72%)] blur-2xl"
              />
              <Image
                src={avatarUrl ?? PORTRAIT}
                alt={`Portrait of ${site.personName}`}
                fill
                priority
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 380px, 300px"
                className="hero-portrait-fade rounded-pill object-cover"
              />
            </div>
            {/* Small friendly accents around the portrait. Kept inside the
                portrait box so they stay clear of the copy on small screens. */}
            <span
              aria-hidden
              className="animate-float pointer-events-none absolute top-[10%] right-[10%] grid size-10 place-items-center rounded-pill border border-line bg-veil/90 text-xl shadow-card backdrop-blur-sm md:size-12 md:text-2xl"
            >
              👋
            </span>
            <span
              aria-hidden
              className="animate-float pointer-events-none absolute bottom-[14%] left-[10%] grid size-10 place-items-center rounded-pill border border-line bg-veil/90 text-xl shadow-card backdrop-blur-sm [animation-delay:1.6s] md:size-12 md:text-2xl"
            >
              😊
            </span>
          </div>

          {/* ---- Oversized wordmark ---- */}
          <p
            aria-hidden
            className="animate-fade-up order-3 -mt-4 text-center text-[clamp(3rem,17vw,13.5rem)] leading-[0.82] font-bold tracking-[-0.03em] text-fg [animation-delay:320ms] lg:order-4 lg:col-span-3 lg:-mt-4"
          >
            {footerWordmark}
          </p>

          {/* ---- Supporting copy + CTAs ---- */}
          <div className="animate-fade-up order-4 lg:order-3 lg:pt-6 [animation-delay:240ms]">
            <p className="text-sm leading-7 text-muted">{site.heroSubtitle}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ButtonLink href="/contact" size="lg">
                Start a Project
                <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href="/projects" size="lg" variant="secondary">
                <Play aria-hidden className="size-3.5 fill-current" />
                View My Work
              </ButtonLink>
            </div>
            <ul className="mt-6 space-y-2">
              {HERO_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2 text-xs text-muted">
                  <Check aria-hidden className="size-3.5 shrink-0 text-accent-text" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
