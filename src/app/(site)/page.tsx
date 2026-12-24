import type { Metadata } from "next";
import { PortfolioHero } from "@/components/content/PortfolioHero";
import { SelectedWork } from "@/components/content/SelectedWork";
import { ServicesOverview } from "@/components/content/ServicesOverview";
import { WhyWork } from "@/components/content/WhyWork";
import { HowItWorks } from "@/components/content/HowItWorks";
import { CarePlansIntro } from "@/components/content/CarePlansIntro";
import { Testimonials } from "@/components/content/Testimonials";
import { FinalCta } from "@/components/content/FinalCta";
import { getPublicTestimonials } from "@/lib/catalog";
import { pageOpenGraph } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  // `absolute` opts out of the root layout's `%s — Emmanuel Builds` template.
  title: { absolute: `${site.name} — ${site.role}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: pageOpenGraph(`${site.name} — ${site.role}`, site.description, "/"),
};

/**
 * Landing page. A single scrolling pitch: hero, selected work, services,
 * reasons to work with Emmanuel Builds, the five-step process, care plans,
 * published testimonials and a closing enquiry call to action.
 */
export default async function HomePage() {
  const testimonials = await getPublicTestimonials();

  return (
    <>
      <PortfolioHero />
      <SelectedWork />
      <ServicesOverview />
      <WhyWork />
      <HowItWorks />
      <CarePlansIntro />
      <Testimonials items={testimonials} />
      <FinalCta />
    </>
  );
}
