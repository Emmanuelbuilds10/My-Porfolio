import { ArrowRight, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { getSiteSettings } from "@/lib/queries";
import { site, whatsappUrl } from "@/lib/site";

/** Closing call to action used at the bottom of the homepage and Services page. */
export async function FinalCta() {
  const settings = await getSiteSettings();
  const email = settings?.email || site.email;
  const whatsappNumber = settings?.whatsappNumber || site.whatsappNumber;

  return (
    <section className="mt-section">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-card border border-line bg-veil px-6 py-14 text-center md:px-10 md:py-16">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[radial-gradient(80%_100%_at_50%_0%,var(--color-accent-soft),transparent_70%)]"
            />
            <h2 className="mx-auto max-w-[560px] font-serif text-[clamp(1.8rem,3.6vw,2.6rem)] leading-[1.12] text-fg">
              Have a project in mind? Let&apos;s talk about it.
            </h2>
            <p className="mx-auto mt-4 max-w-[500px] text-sm leading-7 text-muted">
              Share a few details about your business and what you need. I will reply with
              clear next steps, a timeline and a quote.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/contact" size="lg">
                Start a Project
                <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink
                href={whatsappUrl(
                  "Hi Emmanuel, I would like to talk about a website project.",
                  whatsappNumber,
                )}
                size="lg"
                variant="secondary"
              >
                <MessageCircle aria-hidden className="size-4" />
                Chat on WhatsApp
              </ButtonLink>
            </div>
            <p className="mt-6 text-xs leading-6 text-faint">
              No pressure. An enquiry does not commit you to anything.
            </p>
            <p className="mt-1 text-xs text-faint">
              Prefer email?{" "}
              <a
                href={`mailto:${email}`}
                className="text-accent-text underline underline-offset-2 transition-colors hover:text-fg"
              >
                {email}
              </a>
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
