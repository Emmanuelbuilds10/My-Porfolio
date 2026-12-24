import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getSiteSettings } from "@/lib/queries";
import { site } from "@/lib/site";

/**
 * Chrome for every public page. The admin lives outside this group so it can
 * use its own shell without a navbar or footer.
 *
 * Phase 5 wraps `{children}` in the Framer Motion page transition.
 */
export default async function SiteLayout({ children }: { children: ReactNode }) {
  const settings = await getSiteSettings();
  // The mobile drawer and the footer must show the same profiles. Use the
  // admin-managed URLs when present, and the site defaults otherwise.
  const twitterUrl = (settings ? settings.twitterUrl : site.twitterUrl) || site.twitterUrl;
  const githubUrl = (settings ? settings.githubUrl : site.githubUrl) || site.githubUrl;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-button focus:bg-accent-fill focus:px-4 focus:py-2 focus:text-sm focus:text-on-accent"
      >
        Skip to content
      </a>
      <Navbar twitterUrl={twitterUrl} githubUrl={githubUrl} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
