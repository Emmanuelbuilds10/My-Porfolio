/**
 * Business content for Emmanuel Builds.
 *
 * These values are the public starting point for the services, packages and
 * care plans. They live here as one typed source so the pages stay consistent
 * and can move to the database (and the existing admin) without changing the
 * page components. Prices are editable starting prices, not fixed market rates.
 */

export interface Service {
  slug: string;
  title: string;
  /** Short label used in the services page navigation. */
  shortTitle: string;
  /** Short line used on cards and in lists. */
  tagline: string;
  /** Key into the icon map in `ServiceIcon` components. */
  icon: string;
  what: string;
  who: string;
  included: string[];
  receives: string[];
}

export const services: Service[] = [
  {
    slug: "business-website-design",
    title: "Business Website Design and Development",
    shortTitle: "Business Website",
    tagline: "A professional website that explains what you do and turns visitors into enquiries.",
    icon: "layout",
    what:
      "A custom website designed around your business, your services and the people you want to reach. I plan the pages, write the structure with you, then design and build a site that is clear, fast and easy to use.",
    who:
      "Small and medium-sized businesses that need a strong online home, or businesses whose current website no longer reflects the quality of their work.",
    included: [
      "A short discovery call to understand your business and goals",
      "Page plan and content structure before design starts",
      "Custom design for your key pages",
      "Responsive build for mobile, tablet and desktop",
      "Basic on-page search setup: titles, descriptions and sitemap",
      "Launch support and a walkthrough of how to use the site",
    ],
    receives: [
      "A live website connected to your domain",
      "A clear, editable page structure",
      "Contact and enquiry forms that send messages to you",
      "A short handover note with access details",
    ],
  },
  {
    slug: "landing-pages",
    title: "Landing Page Design and Development",
    shortTitle: "Landing Page",
    tagline: "One focused page built to present an offer and collect enquiries.",
    icon: "mouse-pointer-click",
    what:
      "A single-page website built around one goal, such as promoting a service, launching a product or collecting bookings. Every section guides the visitor toward one clear action.",
    who:
      "Businesses running ads, launching a new offer or testing an idea that needs a clear page to send visitors to.",
    included: [
      "A clear page plan with one main call to action",
      "Custom design for the page sections",
      "Responsive build with fast image loading",
      "One enquiry or sign-up form",
      "Basic search titles and description",
    ],
    receives: [
      "A live landing page on your domain or a subdomain",
      "A form that delivers leads to your email or inbox",
      "A simple layout you can extend later",
    ],
  },
  {
    slug: "multi-page-websites",
    title: "Multi-page Websites",
    shortTitle: "Multi-page Websites",
    tagline: "A complete website with all the pages your business needs.",
    icon: "files",
    what:
      "A full website with several pages, such as Home, About, Services, Portfolio, Blog and Contact. The pages share one navigation, one design system and a consistent structure.",
    who:
      "Growing businesses that need more than one page to explain their services, show their work and answer common customer questions.",
    included: [
      "Site structure and navigation plan",
      "Design for each page template",
      "Responsive build with shared header and footer",
      "Enquiry form and contact details",
      "Basic search setup and sitemap",
    ],
    receives: [
      "A complete website on your domain",
      "Consistent pages that are easy for visitors to browse",
      "A content structure you can grow with new pages",
    ],
  },
  {
    slug: "website-redesign",
    title: "Website Redesign",
    shortTitle: "Website Redesign",
    tagline: "A fresh, modern website built on your existing content and domain.",
    icon: "refresh-cw",
    what:
      "I review your current website, keep the content that still works and rebuild the design and structure around your business today. The goal is a site that looks current, loads well and is easy to use on phones.",
    who:
      "Businesses with an outdated or hard-to-use website that want a better online presence without starting from zero.",
    included: [
      "Review of your current pages and content",
      "New page structure and navigation",
      "Fresh responsive design",
      "Content migration from the old site where it still fits",
      "Redirects for important old links where possible",
      "Basic search titles and descriptions",
    ],
    receives: [
      "A redesigned live website on your domain",
      "Improved mobile layout and clearer calls to action",
      "A list of old URLs and where they now point",
    ],
  },
  {
    slug: "ecommerce-websites",
    title: "E-commerce Websites",
    shortTitle: "E-commerce Websites",
    tagline: "An online store that makes it simple to browse and buy your products.",
    icon: "shopping-bag",
    what:
      "An online store with product pages, categories, a cart and checkout. I set up the store structure and design it around your products and the way your customers like to shop.",
    who:
      "Businesses that want to sell products online and need a store that looks trustworthy and works well on mobile.",
    included: [
      "Product and category structure",
      "Custom store design",
      "Product pages with images, prices and options",
      "Cart and checkout setup",
      "Payment and delivery options confirmed before build",
    ],
    receives: [
      "A live online store on your domain",
      "A simple way to add and manage products",
      "A checkout flow tested before launch",
    ],
  },
  {
    slug: "booking-systems",
    title: "Booking and Appointment Systems",
    shortTitle: "Booking Systems",
    tagline: "Let customers book your services or appointments online.",
    icon: "calendar-check",
    what:
      "A booking page or system where customers choose a service, pick a time and send a request or pay a deposit. I confirm the exact booking rules with you before building.",
    who:
      "Service businesses such as salons, clinics, consultants, tutors and studios that spend time arranging appointments by message or phone.",
    included: [
      "Booking rules and availability plan",
      "Service and time selection flow",
      "Enquiry or booking confirmation messages",
      "Responsive design for the booking pages",
      "Setup of the booking tool or custom flow agreed in the quote",
    ],
    receives: [
      "A live booking page connected to your website",
      "A clear way to see and manage bookings",
      "A walkthrough of how the booking flow works",
    ],
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance and Updates",
    shortTitle: "Website Maintenance",
    tagline: "Ongoing care so your website stays fast, secure and up to date.",
    icon: "life-buoy",
    what:
      "Regular updates, small content changes and checks on your website after launch. You get a reliable person to contact when something needs to change or stops working.",
    who:
      "Business owners who want their website looked after but do not have the time or skills to do it themselves.",
    included: [
      "Software and plugin updates within the agreed plan",
      "Small text, image and content changes",
      "Routine checks for broken links and errors",
      "Backups and basic security checks",
      "Priority email or WhatsApp support during the plan",
    ],
    receives: [
      "A monthly plan with a clear list of what is covered",
      "A record of updates and changes",
      "A friendly point of contact for website issues",
    ],
  },
  {
    slug: "custom-web-applications",
    title: "Custom Web Applications",
    shortTitle: "Custom Web Applications",
    tagline: "Practical web tools built around how your business actually works.",
    icon: "blocks",
    what:
      "Custom web tools such as dashboards, portals, internal systems or client-facing apps. Every project starts with a discovery step so the features and scope are clear before any build work begins.",
    who:
      "Businesses that have outgrown spreadsheets or manual processes and need a focused tool that fits their workflow.",
    included: [
      "Discovery session to define the real problem",
      "Written scope with features, timeline and quote",
      "Design and build of the agreed features",
      "Testing and launch support",
      "Training or handover documentation",
    ],
    receives: [
      "A working web application built to the agreed scope",
      "An admin area for the people who need to manage it",
      "A clear handover with next steps and support options",
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export interface Package {
  id: string;
  name: string;
  priceNgn: string;
  priceUsd: string;
  /** True when the price is a starting point ("From ..."). */
  from?: boolean;
  custom?: boolean;
  description: string;
  /** What is included in the package. */
  features: string[];
  /** What the customer gets at handover. */
  receives: string[];
  /** Clear boundaries of the starting price. */
  limits: string[];
  /** Work and costs not covered by the package. */
  excludes: string[];
  highlighted?: boolean;
  /** Service detail page linked from the package title. */
  serviceSlug: string;
}

export const packages: Package[] = [
  {
    id: "starter-website",
    name: "Starter Website",
    priceNgn: "₦150,000",
    priceUsd: "$250",
    description: "A clean starting point for a new business that needs a professional presence online.",
    features: [
      "Up to 3 pages",
      "Custom mobile-friendly design",
      "Contact form",
      "Basic search titles and description",
      "One revision round",
      "Launch support",
    ],
    receives: [
      "A live website connected to your domain",
      "A contact form that sends enquiries to your email",
      "A short handover note with your access details",
    ],
    limits: [
      "Up to 3 pages in total",
      "One round of revisions on the agreed pages",
      "One contact form; extra forms are quoted separately",
      "Basic search titles and description only; ongoing search work is not included",
    ],
    excludes: [
      "Hosting, domain name and paid third-party tools",
      "Content writing, photography and logo design",
      "Extra pages, extra forms or new features outside the agreed scope",
      "A care plan after launch (available separately)",
    ],
    serviceSlug: "business-website-design",
  },
  {
    id: "business-website",
    name: "Business Website",
    priceNgn: "₦300,000",
    priceUsd: "$500",
    description: "A complete website for a growing business that needs to explain its services clearly.",
    features: [
      "Up to 6 pages",
      "Custom design and layout",
      "Services, About and Contact pages",
      "Enquiry forms",
      "Basic search setup and sitemap",
      "Two revision rounds",
      "Basic training after launch",
    ],
    receives: [
      "A live website connected to your domain",
      "Working enquiry forms that send messages to you",
      "Basic training after launch",
      "A short handover note with your access details",
    ],
    limits: [
      "Up to 6 pages in total",
      "Two rounds of revisions on the agreed pages",
      "One design direction; a full rebrand is not included",
      "Basic search setup only; ongoing search work is not included",
    ],
    excludes: [
      "Hosting, domain name and paid third-party tools",
      "Content writing, photography and logo design",
      "Online store, booking system or custom web app features",
      "Extra pages and new features outside the agreed scope",
      "A care plan after launch (available separately)",
    ],
    highlighted: true,
    serviceSlug: "multi-page-websites",
  },
  {
    id: "business-plus",
    name: "Business Plus",
    priceNgn: "₦450,000",
    priceUsd: "$750",
    description: "A larger website with room for more content, portfolios and growth.",
    features: [
      "Up to 10 pages",
      "Custom design system",
      "Portfolio or project pages",
      "Blog or news section",
      "Multiple enquiry forms",
      "Basic search setup and sitemap",
      "Three revision rounds",
      "Training and handover notes",
    ],
    receives: [
      "A live website connected to your domain",
      "Working enquiry forms and a blog or news section",
      "Training and handover notes",
    ],
    limits: [
      "Up to 10 pages in total",
      "Three rounds of revisions on the agreed pages",
      "One blog or news section; advanced editorial features are quoted separately",
      "Basic search setup only; ongoing search work is not included",
    ],
    excludes: [
      "Hosting, domain name and paid third-party tools",
      "Content writing, photography and logo design",
      "Online store, booking system or custom web app features",
      "Extra pages and new features outside the agreed scope",
      "A care plan after launch (available separately)",
    ],
    serviceSlug: "multi-page-websites",
  },
  {
    id: "ecommerce-website",
    name: "E-commerce Website",
    priceNgn: "₦500,000",
    priceUsd: "$850",
    from: true,
    description: "An online store with product pages, cart and checkout.",
    features: [
      "Product and category pages",
      "Cart and checkout setup",
      "Payment and delivery options confirmed in the quote",
      "Mobile-friendly store design",
      "Product management walkthrough",
    ],
    receives: [
      "A live online store connected to your domain",
      "A tested cart and checkout flow",
      "A product management walkthrough",
      "A short handover note with your access details",
    ],
    limits: [
      "Product and category count is agreed in your quote",
      "Two rounds of revisions on the agreed templates",
      "Payment, delivery and tax rules confirmed before the build starts",
      "Product entry is limited to the agreed set; bulk upload is quoted separately",
    ],
    excludes: [
      "Hosting, domain name and paid third-party tools",
      "Payment gateway transaction fees and monthly subscription fees",
      "Product photography, copywriting and data entry for a large catalogue",
      "Custom integrations and features outside the agreed scope",
      "A care plan after launch (available separately)",
    ],
    serviceSlug: "ecommerce-websites",
  },
  {
    id: "website-redesign",
    name: "Website Redesign",
    priceNgn: "₦200,000",
    priceUsd: "$350",
    from: true,
    description: "A fresh design for an existing website, keeping the content that still works.",
    features: [
      "Review of the current site",
      "New page structure and navigation",
      "Fresh responsive design",
      "Content migration where it fits",
      "Redirects for key old pages where possible",
    ],
    receives: [
      "A redesigned live website on your domain",
      "A list of old URLs and where they now point",
      "A short handover note with your access details",
    ],
    limits: [
      "Page count, content migration and redirects are agreed in your quote",
      "Two rounds of revisions on the agreed pages",
      "Existing content is reused where it fits; new content is not written for you",
      "Redirects are set up only for important old links where possible",
    ],
    excludes: [
      "Hosting, domain name and paid third-party tools",
      "New features that were not on the old website, unless quoted",
      "Content writing, photography and logo design",
      "Online store, booking system or custom web app features unless quoted",
      "A care plan after launch (available separately)",
    ],
    serviceSlug: "website-redesign",
  },
  {
    id: "custom-web-applications",
    name: "Custom Web Applications",
    priceNgn: "Custom quote",
    priceUsd: "Custom quote",
    custom: true,
    description: "Dashboards, portals and custom tools priced after a discovery session.",
    features: [
      "Discovery session",
      "Written scope and feature list",
      "Clear timeline and quote",
      "Build, testing and handover",
    ],
    receives: [
      "A working web application built to the agreed scope",
      "An admin area for the people who need to manage it",
      "Training or handover documentation",
      "A clear list of next steps and support options",
    ],
    limits: [
      "Features are limited to the written scope agreed after discovery",
      "Changes outside the agreed scope are quoted separately",
      "Timeline, milestones and revision rounds are set in the quote",
    ],
    excludes: [
      "Hosting, domain name and third-party service fees",
      "Ongoing maintenance unless agreed separately in a care plan or quote",
      "Features not listed in the written scope",
      "Data entry or migration unless listed in the scope",
    ],
    serviceSlug: "custom-web-applications",
  },
];

export interface CarePlan {
  id: string;
  name: string;
  priceNgn: string;
  priceUsd: string;
  description: string;
  /** What is covered each month. */
  features: string[];
  /** Clear limits on hours, support and rollover. */
  limits: string[];
  /** Work and costs not covered by the plan. */
  excludes: string[];
  highlighted?: boolean;
}

export const carePlans: CarePlan[] = [
  {
    id: "basic-care",
    name: "Basic",
    priceNgn: "₦20,000",
    priceUsd: "$35",
    description: "Simple peace of mind for a small website.",
    features: [
      "Monthly software updates",
      "Routine broken-link check",
      "Up to 1 hour of small content changes",
      "Email support",
    ],
    limits: [
      "Covers one website",
      "Up to 1 hour of small content changes each month",
      "Unused change hours do not roll over",
      "Email support only",
    ],
    excludes: [
      "New pages, new features and design changes",
      "Hosting, domain name and third-party subscription fees",
      "Urgent or out-of-hours work",
      "Extra work above the monthly hours, unless quoted first",
    ],
  },
  {
    id: "standard-care",
    name: "Standard",
    priceNgn: "₦40,000",
    priceUsd: "$65",
    description: "Regular care for a business website that changes often.",
    features: [
      "Monthly software updates",
      "Routine checks and backups",
      "Up to 3 hours of content changes",
      "Email and WhatsApp support",
      "Monthly update summary",
    ],
    limits: [
      "Covers one website",
      "Up to 3 hours of content changes each month",
      "Unused change hours do not roll over",
      "Email and WhatsApp support during working hours",
    ],
    excludes: [
      "New pages, new features and design changes beyond small fixes",
      "Hosting, domain name and third-party subscription fees",
      "Urgent or out-of-hours work",
      "Extra work above the monthly hours, unless quoted first",
    ],
    highlighted: true,
  },
  {
    id: "premium-care",
    name: "Premium",
    priceNgn: "₦75,000",
    priceUsd: "$120",
    description: "Priority support for a website your business depends on.",
    features: [
      "Updates, checks and backups",
      "Up to 6 hours of content changes",
      "Priority email and WhatsApp support",
      "Small improvements and fixes",
      "Monthly report and review call",
    ],
    limits: [
      "Covers one website",
      "Up to 6 hours of content changes each month",
      "Unused change hours do not roll over",
      "Priority email and WhatsApp support during working hours",
    ],
    excludes: [
      "New pages, new features and full redesigns",
      "Hosting, domain name and third-party subscription fees",
      "Out-of-hours work unless agreed in advance",
      "Extra work above the monthly hours, unless quoted first",
    ],
  },
];

/** Look up a package by id from the shared list. Throws on a typo in code. */
function requirePackage(id: string): Package {
  const item = packages.find((entry) => entry.id === id);
  if (!item) throw new Error(`Unknown package: ${id}`);
  return item;
}

const starterPackage = requirePackage("starter-website");
const businessPackage = requirePackage("business-website");
const ecommercePackage = requirePackage("ecommerce-website");

/** Lowest starting price, shared by the homepage services overview. */
export const startingPrice = {
  ngn: starterPackage.priceNgn,
  usd: starterPackage.priceUsd,
  label: `${starterPackage.priceNgn} / ${starterPackage.priceUsd}`,
} as const;

/** Common note shown beside pricing. Kept in one place so pages agree. */
export const pricingNote =
  "Prices are starting points and are confirmed in your quote. Complex integrations, extra features, hosting, domains and third-party subscriptions may cost extra. Each quote states exactly what is included and how many revision rounds are covered.";

/** Options for the enquiry form's service, budget and timeline fields. */
export const budgetOptions = [
  `Under ${starterPackage.priceNgn} / ${starterPackage.priceUsd}`,
  `${starterPackage.priceNgn} – ${businessPackage.priceNgn} / ${starterPackage.priceUsd} – ${businessPackage.priceUsd}`,
  `${businessPackage.priceNgn} – ${ecommercePackage.priceNgn} / ${businessPackage.priceUsd} – ${ecommercePackage.priceUsd}`,
  `Over ${ecommercePackage.priceNgn} / ${ecommercePackage.priceUsd}`,
  "Not sure yet",
] as const;

export const timelineOptions = [
  "As soon as possible",
  "Within 1 month",
  "1 – 3 months",
  "3+ months",
  "Not sure yet",
] as const;

/** Why work with Emmanuel Builds (homepage and service pages reuse this). */
export const reasons = [
  {
    icon: "palette",
    title: "Thoughtful design",
    description:
      "Every page is planned around your customers. The design looks good, but more importantly it makes the next step easy to find.",
  },
  {
    icon: "smartphone",
    title: "Responsive websites",
    description:
      "Your site is built to work on phones, tablets and computers. Most visitors will find you on a phone, so that comes first.",
  },
  {
    icon: "wrench",
    title: "Practical solutions",
    description:
      "I build what your business needs and can manage. You get clear advice, not features that add cost without adding value.",
  },
  {
    icon: "messages-square",
    title: "Direct communication",
    description:
      "You talk to me, not a team of account managers. You get clear updates and honest answers about scope, time and cost.",
  },
  {
    icon: "life-buoy",
    title: "Support after launch",
    description:
      "Launch is not the end. I stay available for fixes and offer care plans for ongoing updates and checks.",
  },
] as const;
