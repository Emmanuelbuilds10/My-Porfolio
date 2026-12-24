/**
 * Site-wide identity. Values that the admin edits later live in the database
 * (`site_settings`); this object holds the things that must exist before a
 * request is made — metadata, fallbacks and the canonical origin.
 */
export const site = {
  name: "Emmanuel Builds",
  personName: "Emmanuel",
  role: "Web design and development",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Emmanuel Builds helps small and growing businesses build a stronger online presence through thoughtful website design, development and ongoing support.",

  /** Short label shown beside the hero heading. */
  heroHandle: "Independent web designer & developer",
  heroTitle: "Websites that help your business look professional and win trust.",
  heroSubtitle:
    "I help small and growing businesses build a stronger online presence through thoughtful website design, development and ongoing support.",
  /** Small badge above the hero title. */
  availabilityLabel: "Available for new projects",

  /** Landing section labels (the violet-dot eyebrows). */
  workEyebrow: "Selected Work",
  servicesEyebrow: "Services",
  whyEyebrow: "Why work with Emmanuel Builds",
  processEyebrow: "How It Works",
  aboutEyebrow: "About",
  testimonialsEyebrow: "Testimonials",
  contactEyebrow: "Start a project",

  /** The headline in the "How it works" section. */
  processHeading: "A simple, clear process from first idea to launch and support.",
  processSubtitle:
    "You always know what happens next. Here are the five steps I follow on every project.",
  /** The headline above the testimonial carousel. */
  testimonialsSubtitle: "Here are a few kind words from people I've had the pleasure of working with.",
  /** The headline in the "Selected work" section. */
  workSubtitle: "Recent websites and digital products I have designed and built.",
  workSubtitleAside: "Real projects. Thoughtful design. Built to help businesses do more online.",
  /** The button under each Selected Work card. */
  caseStudyLabel: "View case study",

  /** Fallback bio shown on the landing "About" section when `site_settings` is not configured. */
  aboutBio: [
    "I'm Emmanuel, a web designer and developer. I build clean, modern websites for small and growing businesses that want to look professional and be trusted online.",
    "Most of my work is with Next.js, TypeScript and Postgres. I care about websites that load fast on a phone, read clearly and make it easy for a visitor to get in touch.",
    "I work directly with the person who owns the business. That keeps decisions simple, feedback quick and the final website focused on what your customers need.",
  ],
  /** The call to action in the landing "About" section. */
  aboutCtaLabel: "Start a Project",
  /** Contact section copy. */
  contactTitle: "Let's talk about your project.",
  contactBody:
    "Tell me what your business needs and where you want the website to take you. I will reply with clear next steps, a timeline and a quote.",
  phone: "+234 8142 052 254",
  /** Digits only, used to build the WhatsApp link. */
  whatsappNumber: "2348142052254",
  location: "Remote",
  /** Typical working hours or reply note is kept out of promises; see contact page copy. */

  /** Headline and hero copy for the inner pages. */
  writingHeroTitle: "The Blog",
  writingHeroSubtitle:
    "Notes on web design, development and building for the web.",
  projectsHeroSubtitle:
    "A selection of websites, online stores and web apps I have designed and built.",
  servicesHeroSubtitle:
    "Websites and web apps built around your business, your customers and the way you work.",
  aboutHeroSubtitle: "The person behind the pixels",
  /** Copy for the About page's contact panel. */
  sayHelloTitle: "Let's talk about your website",
  sayHelloBody:
    "Tell me what you need and what you want your website to do. I will reply with clear next steps.",
  email: "emmanueluwadiegwu10@gmail.com",
  twitterUrl: "https://twitter.com/emmanuel",
  githubUrl: "https://github.com/emmanuel",
  dribbbleUrl: "https://dribbble.com/Skyezkreative",
  linkedinUrl: "https://www.linkedin.com/in/emmanuel",
} as const;

/** Build a WhatsApp chat link, optionally with a pre-filled message. */
export function whatsappUrl(message?: string, number?: string | null): string {
  const digits = (number ?? "").replace(/\D/g, "") || site.whatsappNumber;
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Extract the @handle from a Twitter/X profile URL
 * (`https://x.com/handle` or `https://twitter.com/@handle` -> `handle`).
 * Returns null for any other URL, including relative or malformed ones.
 */
export function twitterHandle(url: string): string | null {
  try {
    const { hostname, pathname } = new URL(url);
    if (!/(^|\.)x\.com$|(^|\.)twitter\.com$/.test(hostname)) return null;
    const handle = pathname.split("/")[1]?.replace(/^@/, "");
    return handle || null;
  } catch {
    return null;
  }
}

/**
 * X "Contact" deep link built from the stored profile URL.
 */
export function xContactUrl(twitterUrl: string): string {
  const handle = twitterHandle(twitterUrl);
  return handle
    ? `https://twitter.com/messages/compose?recipient_id=${handle}`
    : twitterUrl;
}

/**
 * Footer lockup. Kept separate from `site` because it is presentational: the
 * oversized outline wordmark is drawn from the name split across the design.
 */
export const footerWordmark = "Emmanuel";

/**
 * Primary navigation, rendered identically on every public page and reused by
 * the footer's "Quick Navigation". The blog is still reachable from the footer.
 */
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** Extra links shown in the footer beside the main navigation. */
export const footerSecondaryLinks = [{ href: "/writing", label: "Blog" }] as const;

/** The skill chips floating around the hero portrait. */
export const heroSkills = [
  { label: "Website Design", position: "top-left" },
  { label: "Web Development", position: "top-right" },
  { label: "E-commerce", position: "mid-left" },
  { label: "Booking Systems", position: "mid-right" },
  { label: "Website Care", position: "low-left" },
  { label: "Custom Web Apps", position: "low-right" },
] as const;

/** The five steps in the home page's "How it works" band. */
export const processSteps = [
  {
    icon: "search",
    title: "Discovery",
    description:
      "We talk about your business, your goals and what the website must do. I learn who your customers are and what they need to find.",
  },
  {
    icon: "pen-tool",
    title: "Planning and design",
    description:
      "I plan the pages and content, then design the layout around your brand. You review the design before I build anything.",
  },
  {
    icon: "code",
    title: "Development",
    description:
      "I build the website to work well on phones, tablets and computers. Pages load fast and are easy for you to update.",
  },
  {
    icon: "clipboard-check",
    title: "Review and revisions",
    description:
      "You test the website and send feedback. We agree on the number of revision rounds in the quote, then I make the changes.",
  },
  {
    icon: "rocket",
    title: "Launch and support",
    description:
      "I test everything, connect your domain and launch the site. After launch I stay available for fixes and care plan support.",
  },
] as const;

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  /** Falls back to the person's initial when there is no portrait. */
  avatarUrl?: string;
}

/**
 * Client quotes. The database has no testimonials table yet, so they live here
 * — the carousel reads the same shape a table would return.
 *
 * Deliberately empty. Add only quotes you actually received, with the person's
 * permission and their real name and role. The section renders nothing while
 * this list is empty.
 */
export const testimonials: Testimonial[] = [];

/**
 * Contact panel's two quick details. Both come from `site` so the landing page
 * and the footer can never disagree about how to reach him.
 */
export const contactDetails = [
  { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: "phone", label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s+/g, "")}` },
] as const;
