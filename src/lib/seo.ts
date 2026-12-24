import type { Metadata } from "next";
import { site } from "@/lib/site";

/** Default social preview image. Real page covers replace it on detail pages. */
export const defaultOgImage = {
  url: "/images/hero-work.jpg",
  width: 1600,
  height: 1067,
  alt: `${site.name} — ${site.role}`,
};

/** Build page-specific Open Graph metadata so shares never show another page's URL. */
export function pageOpenGraph(
  title: string,
  description: string,
  path: string,
  imageUrl?: string | null,
): NonNullable<Metadata["openGraph"]> {
  const fullTitle = title.includes(site.name) ? title : `${title} — ${site.name}`;
  return {
    type: "website",
    siteName: site.name,
    title: fullTitle,
    description,
    url: path,
    images: imageUrl ? [{ url: imageUrl, alt: fullTitle }] : [defaultOgImage],
  };
}
