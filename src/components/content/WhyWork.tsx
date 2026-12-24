import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/content/ServiceIcon";
import { reasons } from "@/lib/services";
import { site } from "@/lib/site";

/** Homepage "Why work with Emmanuel Builds" band. */
export function WhyWork() {
  return (
    <section id="why" className="mt-section scroll-mt-24">
      <Container>
        <div className="mx-auto max-w-[620px] text-center">
          <Eyebrow className="justify-center">{site.whyEyebrow}</Eyebrow>
          <h2 className="mt-4 font-serif text-[clamp(1.6rem,3.2vw,2.3rem)] leading-[1.15] text-fg">
            A direct, practical partner for your website.
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted">
            You work with one person from the first call to launch and beyond. That keeps
            the process clear and the website focused on your goals.
          </p>
        </div>

        <ul className="mt-stack grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5">
          {reasons.map((reason, index) => (
            <li key={reason.title} className="h-full">
              <Reveal delay={index * 70} className="h-full">
                <div className="flex h-full items-start gap-4 rounded-card border border-line bg-veil p-5 sm:flex-col sm:p-6">
                  <span className="grid size-10 shrink-0 place-items-center rounded-card bg-accent-soft text-accent-text">
                    <ServiceIcon name={reason.icon} className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-base text-fg">{reason.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted">{reason.description}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
