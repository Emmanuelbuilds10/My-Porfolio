/**
 * Shared package terms and add-ons.
 *
 * These values are the fallback when Supabase is not configured or the
 * service_addons table is missing. Once migration 009 has run, the add-ons
 * table is the source of truth and is editable from /admin/packages.
 */

export type AddonGroup = "general" | "ecommerce" | "custom";

export interface Addon {
  id: string;
  name: string;
  price: string;
  group: AddonGroup;
}

export const ADDON_GROUP_LABELS: Record<AddonGroup, string> = {
  general: "General add-ons",
  ecommerce: "E-commerce only",
  custom: "Custom Web App only",
};

export const addons: Addon[] = [
  { id: "extra-page", name: "Extra page", price: "₦15,000", group: "general" },
  { id: "extra-revision", name: "Extra revision round", price: "₦15,000", group: "general" },
  { id: "extra-section", name: "Extra section (Landing Page)", price: "₦10,000", group: "general" },
  { id: "blog-section", name: "Blog or news section", price: "₦50,000", group: "general" },
  { id: "booking-system", name: "Online booking system", price: "from ₦150,000", group: "general" },
  { id: "extra-form", name: "Extra enquiry form", price: "₦15,000", group: "general" },
  { id: "basic-seo", name: "Basic SEO setup", price: "₦20,000", group: "general" },
  { id: "fuller-seo", name: "Fuller SEO setup", price: "₦30,000", group: "general" },
  { id: "google-business", name: "Google Business Profile setup", price: "₦15,000", group: "general" },
  { id: "copywriting", name: "Copywriting", price: "from ₦20,000 per page", group: "general" },
  { id: "logo-design", name: "Logo design", price: "from ₦30,000", group: "general" },
  { id: "domain-hosting", name: "Domain and hosting setup", price: "₦10,000", group: "general" },
  { id: "extra-products", name: "Extra products", price: "₦10,000 per 20", group: "ecommerce" },
  { id: "discount-codes", name: "Discount codes", price: "₦30,000", group: "ecommerce" },
  { id: "product-descriptions", name: "Product descriptions", price: "from ₦1,500 each", group: "ecommerce" },
  { id: "training-session", name: "Training session", price: "₦30,000", group: "custom" },
  {
    id: "extra-features",
    name: "Extra features and integrations",
    price: "quoted separately",
    group: "custom",
  },
];

/** Terms that apply to every project package. */
export const packageTerms = {
  notIncluded: [
    "Hosting, domain name and paid third-party tools",
    "Content writing, photography and logo design",
    "A care plan after launch (available separately)",
  ],
  payment: {
    standard: "50% to start and 50% before launch.",
    complex:
      "E-commerce and Custom Web Apps: 40% to start, 30% at design approval, 30% before launch.",
  },
  timeline: "Timeline starts after the deposit and client content are received.",
  rush: "Rush delivery: add 30%.",
  prices: "Prices are starting points and confirmed in a written quote.",
} as const;
