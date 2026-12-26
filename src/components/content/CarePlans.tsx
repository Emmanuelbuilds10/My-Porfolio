import { Minus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CarePlansGrid } from "@/components/content/CarePlansGrid";
import { getPublicCarePlans } from "@/lib/catalog";
import type { CarePlan } from "@/lib/services";
import { cn } from "@/lib/utils";

/** Limit lines that appear in every plan; shown once in the shared note. */
function sharedLines(plans: CarePlan[], key: "limits" | "excludes"): string[] {
  if (plans.length === 0) return [];
  return plans[0][key].filter((line) => plans.every((plan) => plan[key].includes(line)));
}

/** Website care plans band, used on the Services page. */
export async function CarePlans({ className }: { className?: string }) {
  const carePlans = await getPublicCarePlans();
  if (carePlans.length === 0) return null;

  const commonLimits = sharedLines(carePlans, "limits");
  const commonExcludes = sharedLines(carePlans, "excludes");

  return (
    <section id="care-plans" className={cn("mt-10 scroll-mt-24 md:mt-14", className)}>
      <Container>
        <div className="grid gap-3 md:grid-cols-2 md:items-end md:gap-4">
          <div>
            <Eyebrow>Website care</Eyebrow>
            <h2 className="mt-2.5 max-w-[520px] font-serif text-[clamp(1.5rem,3.2vw,2.3rem)] leading-[1.15] text-fg">
              Keep your website updated and looked after after launch.
            </h2>
          </div>
          <p className="text-sm leading-6 text-muted md:max-w-[380px] md:justify-self-end md:text-right">
            A care plan gives you a reliable person to call when something needs updating,
            fixing or changing.
          </p>
        </div>

        <CarePlansGrid plans={carePlans} />

        <p className="mt-4 text-center text-xs leading-6 text-muted md:text-sm">
          First month free with Business Website and E-commerce projects.
        </p>

        <div className="mt-4 rounded-card border border-line bg-veil px-4 py-3 text-xs leading-6 text-muted md:px-5 md:py-4">
          <p className="font-medium text-fg">Applies to all care plans</p>
          <ul className="mt-1.5 flex flex-wrap gap-x-6 gap-y-1">
            {[...commonLimits, ...commonExcludes].map((line) => (
              <li key={line} className="flex items-start gap-2">
                <Minus aria-hidden className="mt-1.5 size-3 shrink-0 text-faint" />
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-faint">
            Extra work outside a plan is quoted before it starts.
          </p>
        </div>
      </Container>
    </section>
  );
}
