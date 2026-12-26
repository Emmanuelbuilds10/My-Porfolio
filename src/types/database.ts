export type ContentType = "post" | "project";
export type PublishStatus = "draft" | "published" | "scheduled";
export type ProjectStatus = "live" | "in-progress" | "archived";

/**
 * Row shapes mirroring the Postgres schema. The seed and queries map the
 * snake_case columns onto these camelCase domain types once, at the edge.
 */
export interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  created_at: string;
}

/** One extra image attached to a post or project (`content.gallery`). */
export interface ContentImageRow {
  url: string;
  alt: string;
}

export interface ContentRow {
  id: string;
  type: ContentType;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  cover_image_url: string | null;
  gallery: ContentImageRow[] | null;
  category_id: string | null;
  tags: string[];
  tech_stack: string[];
  live_url: string | null;
  repo_url: string | null;
  project_status: ProjectStatus | null;
  featured: boolean;
  publish_status: PublishStatus;
  published_at: string | null;
  read_time: number | null;
  blur_data_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface FactRow {
  id: string;
  icon: string;
  label: string;
  value: string;
  sort_order: number;
}

export interface SiteSettingsRow {
  id: number;
  name: string;
  role: string;
  location: string | null;
  email: string;
  bio: string;
  avatar_url: string | null;
  twitter_url: string | null;
  github_url: string | null;
  /**
   * Legacy column name. It has always stored the Dribbble profile URL (the
   * footer renders it as Dribbble); the app exposes it as `dribbbleUrl`.
   */
  behance_url: string | null;
  linkedin_url: string | null;
  /** Added by migration 008; optional until then. */
  phone?: string | null;
  whatsapp_number?: string | null;
  updated_at: string;
}

export interface SubscriberRow {
  id: string;
  email: string;
  created_at: string;
}

export interface MessageRow {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
  /** Project enquiry fields. Optional for databases before migration 007. */
  business_name?: string | null;
  service?: string | null;
  budget?: string | null;
  timeline?: string | null;
}

export interface ServiceRow {
  id: string;
  slug: string;
  title: string;
  short_title: string;
  tagline: string;
  icon: string;
  what: string;
  who: string;
  included: string[];
  receives: string[];
  sort_order: number;
  is_published: boolean;
}

export interface ServicePackageRow {
  id: string;
  slug: string;
  name: string;
  price_ngn: string;
  price_usd: string;
  /** Added by migration 009; optional until then. */
  delivery?: string;
  is_from: boolean;
  is_custom: boolean;
  description: string;
  features: string[];
  receives: string[];
  limits: string[];
  excludes: string[];
  service_slug: string | null;
  is_highlighted: boolean;
  sort_order: number;
  is_published: boolean;
}

export interface ServiceAddonRow {
  id: string;
  name: string;
  price: string;
  group_key: "general" | "ecommerce" | "custom";
  sort_order: number;
  is_published: boolean;
}

export interface CarePlanRow {
  id: string;
  slug: string;
  name: string;
  price_ngn: string;
  price_usd: string;
  description: string;
  features: string[];
  limits: string[];
  excludes: string[];
  is_highlighted: boolean;
  sort_order: number;
  is_published: boolean;
}

export interface TestimonialRow {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar_url: string | null;
  sort_order: number;
  is_published: boolean;
}

export interface LandingImageRow {
  id: string;
  image_url: string;
  alt: string;
  sort_order: number;
  created_at: string;
}
