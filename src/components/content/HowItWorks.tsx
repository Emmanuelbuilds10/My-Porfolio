import {
  ClipboardCheck,
  Code,
  PenTool,
  Rocket,
  Search,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps, site } from "@/lib/site";

/**
 * Icon keys the `processSteps` entries use. Anything unrecognised falls back to
 * the searching glass so a typo can never blank out a whole step.
 */
const STEP_ICONS: Record<string, LucideIcon> = {
  search: Search,
  "pen-tool": PenTool,
  code: Code,
  "clipboard-check": ClipboardCheck,
  rocket: Rocket,
};

/** Landing "How It Works": a heading pair, then the five process steps. */
export function HowItWorks() {
  return (
    <section id="process" className="mt-section scroll-mt-24">
      <Container>
        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <div>
            <Eyebrow>{site.processEyebrow}</Eyebrow>
            <h2 className="mt-4 max-w-[520px] font-serif text-[clamp(1.6rem,3.2vw,2.3rem)] leading-[1.15] text-fg">
              {site.processHeading}
            </h2>
          </div>
          <p className="text-sm leading-7 text-muted md:max-w-[380px] md:justify-self-end md:pt-2 md:text-right">
            {site.processSubtitle}
          </p>
        </div>

        <ol className="mt-stack grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5">
          {processSteps.map((step, index) => {
            const Icon = STEP_ICONS[step.icon] ?? Search;

            return (
              <li key={step.title} className="h-full">
                <Reveal delay={index * 80} className="h-full">
                  <div className="flex h-full gap-4 rounded-card border border-line bg-veil p-5 sm:flex-col sm:gap-0 sm:p-6">
                    <div className="flex shrink-0 flex-col items-center gap-2 self-start sm:flex-row sm:justify-between sm:self-auto sm:gap-3">
                      <span className="grid size-10 place-items-center rounded-card border border-line-strong bg-canvas text-accent-text sm:size-11">
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <span
                        aria-hidden
                        className="font-serif text-xs tracking-[0.12em] text-faint sm:text-sm"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif text-base text-fg sm:mt-5 sm:text-lg">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-6 text-muted sm:mt-2 sm:text-sm sm:leading-7">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
