import type { ContentItem, SiteSettings } from "@/lib/types";
import { site } from "@/lib/site";

/**
 * JSON-LD builders for search engines and social previews.
 *
 * Everything here comes from data the site already shows: the business name,
 * role, contact details, the published post/project and its own dates. No
 * ratings, reviews, prices or locations are invented — a value is omitted when
 * the database has nothing for it.
 */

/** Absolute URL for a path, so structured data never points at localhost. */
export function absoluteUrl(path: string): string {
  const base = site.url.replace(/\/$/, "");
  if (/^https?:\/\//.test(path)) return path;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Absolute image URL, with a site default when the item has no cover. */
function imageUrl(url: string | null | undefined): string {
  return absoluteUrl(url || "/images/hero-work.jpg");
}

function socialProfiles(settings: SiteSettings | null): string[] {
  return [settings?.twitterUrl, settings?.githubUrl, settings?.dribbbleUrl, settings?.linkedinUrl]
    .map((url) => url?.trim())
    .filter((url): url is string => Boolean(url));
}

function personJsonLd(settings: SiteSettings | null) {
  const base = absoluteUrl("/");
  const name = settings?.name ?? site.personName;
  const role = settings?.role ?? site.role;
  const email = settings?.email || site.email;
  const avatar = imageUrl(settings?.avatarUrl);
  const sameAs = socialProfiles(settings);

  return {
    "@type": "Person",
    "@id": `${base}#person`,
    name,
    jobTitle: role,
    url: absoluteUrl("/about"),
    image: avatar,
    ...(email ? { email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** Homepage graph: the website, the business and the person behind it. */
export function websiteJsonLd(settings: SiteSettings | null) {
  const base = absoluteUrl("/");
  const email = settings?.email || site.email;
  const phone = settings?.phone || site.phone;
  const location = settings?.location?.trim();
  const sameAs = socialProfiles(settings);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${base}#website`,
        url: base,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": `${base}#business` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${base}#business`,
        name: site.name,
        url: base,
        description: site.description,
        image: imageUrl(settings?.avatarUrl),
        founder: { "@id": `${base}#person` },
        ...(email ? { email } : {}),
        ...(phone ? { telephone: phone } : {}),
        ...(location
          ? { address: { "@type": "PostalAddress", addressLocality: location } }
          : {}),
        ...(sameAs.length ? { sameAs } : {}),
      },
      personJsonLd(settings),
    ],
  };
}

/** About page: a profile page whose main subject is the person. */
export function aboutPageJsonLd(settings: SiteSettings | null) {
  const name = settings?.name ?? site.personName;
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: absoluteUrl("/about"),
    name: `About ${name}`,
    description: `About ${name} — ${settings?.role ?? site.role}.`,
    mainEntity: personJsonLd(settings),
  };
}

/** One service page. */
export function serviceJsonLd(service: { slug: string; title: string; tagline: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.tagline,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: {
      "@type": "ProfessionalService",
      name: site.name,
      url: absoluteUrl("/"),
    },
  };
}

/** A published blog post. */
export function postJsonLd(post: ContentItem, settings: SiteSettings | null) {
  const url = absoluteUrl(`/writing/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: post.title,
    description: post.excerpt,
    image: imageUrl(post.coverImageUrl),
    url,
    inLanguage: "en",
    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: settings?.name ?? site.personName,
      url: absoluteUrl("/about"),
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: absoluteUrl("/"),
    },
    ...(post.category ? { articleSection: post.category.name } : {}),
    ...(post.tags.length ? { keywords: post.tags.join(", ") } : {}),
  };
}

/** A published project / case study. */
export function projectJsonLd(project: ContentItem, settings: SiteSettings | null) {
  const url = absoluteUrl(`/projects/${project.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.excerpt,
    image: imageUrl(project.coverImageUrl),
    url,
    ...(project.publishedAt ? { datePublished: project.publishedAt } : {}),
    dateModified: project.updatedAt,
    creator: {
      "@type": "Person",
      name: settings?.name ?? site.personName,
      url: absoluteUrl("/about"),
    },
    ...(project.techStack.length ? { keywords: project.techStack.join(", ") } : {}),
    ...(project.liveUrl ? { sameAs: [project.liveUrl] } : {}),
  };
}

/** Trail shown under the page title in search results. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
