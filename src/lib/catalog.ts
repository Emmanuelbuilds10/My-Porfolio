import { cache } from "react";
import { isSupabaseConfigured } from "@/lib/queries";
import { createPublicClient } from "@/lib/supabase/server";
import {
  carePlans as fallbackCarePlans,
  packages as fallbackPackages,
  services as fallbackServices,
  type CarePlan,
  type Package,
  type Service,
} from "@/lib/services";
import { addons as fallbackAddons, type Addon } from "@/lib/pricing";
import { testimonials as fallbackTestimonials, type Testimonial } from "@/lib/site";
import type {
  CarePlanRow,
  ServiceAddonRow,
  ServicePackageRow,
  ServiceRow,
  TestimonialRow,
} from "@/types/database";

/**
 * Public catalogue queries.
 *
 * Reads the admin-managed tables from migration 008. When Supabase is not
 * configured — or a database has not run the migration yet — the static
 * defaults in `services.ts` / `site.ts` are used so the site keeps working.
 * Once the tables exist, the database is the source of truth: unpublished and
 * deleted rows disappear from the public site.
 */

function logFallback(name: string, message: string) {
  console.error(`${name}: ${message}`);
}

function mapService(row: ServiceRow): Service {
  return {
    slug: row.slug,
    title: row.title,
    shortTitle: row.short_title || row.title,
    tagline: row.tagline,
    icon: row.icon,
    what: row.what,
    who: row.who,
    included: row.included ?? [],
    receives: row.receives ?? [],
  };
}

function mapPackage(row: ServicePackageRow): Package {
  return {
    id: row.slug,
    name: row.name,
    priceNgn: row.price_ngn,
    priceUsd: row.price_usd,
    delivery: row.delivery ?? "",
    from: row.is_from || undefined,
    custom: row.is_custom || undefined,
    description: row.description,
    features: row.features ?? [],
    receives: row.receives ?? [],
    limits: row.limits ?? [],
    excludes: row.excludes ?? [],
    highlighted: row.is_highlighted || undefined,
    serviceSlug: row.service_slug ?? "",
  };
}

function mapCarePlan(row: CarePlanRow): CarePlan {
  return {
    id: row.slug,
    name: row.name,
    priceNgn: row.price_ngn,
    priceUsd: row.price_usd,
    description: row.description,
    features: row.features ?? [],
    limits: row.limits ?? [],
    excludes: row.excludes ?? [],
    highlighted: row.is_highlighted || undefined,
  };
}

function mapTestimonial(row: TestimonialRow): Testimonial {
  return {
    id: row.id,
    quote: row.quote,
    name: row.name,
    role: row.role,
    avatarUrl: row.avatar_url ?? undefined,
  };
}

export const getPublicServices = cache(async (): Promise<Service[]> => {
  if (!isSupabaseConfigured()) return fallbackServices;

  const { data, error } = await createPublicClient()
    .from("services")
    .select(
      "id, slug, title, short_title, tagline, icon, what, who, included, receives, sort_order, is_published",
    )
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .returns<ServiceRow[]>();

  if (error) {
    logFallback("getPublicServices", error.message);
    return fallbackServices;
  }
  return (data ?? []).map(mapService);
});

export const getPublicPackages = cache(async (): Promise<Package[]> => {
  if (!isSupabaseConfigured()) return fallbackPackages;

  const { data, error } = await createPublicClient()
    .from("service_packages")
    .select(
      "id, slug, name, price_ngn, price_usd, delivery, is_from, is_custom, description, features, receives, limits, excludes, service_slug, is_highlighted, sort_order, is_published",
    )
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .returns<ServicePackageRow[]>();

  if (error) {
    logFallback("getPublicPackages", error.message);
    return fallbackPackages;
  }
  return (data ?? []).map(mapPackage);
});

export const getPublicCarePlans = cache(async (): Promise<CarePlan[]> => {
  if (!isSupabaseConfigured()) return fallbackCarePlans;

  const { data, error } = await createPublicClient()
    .from("care_plans")
    .select(
      "id, slug, name, price_ngn, price_usd, description, features, limits, excludes, is_highlighted, sort_order, is_published",
    )
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .returns<CarePlanRow[]>();

  if (error) {
    logFallback("getPublicCarePlans", error.message);
    return fallbackCarePlans;
  }
  return (data ?? []).map(mapCarePlan);
});

export const getPublicTestimonials = cache(async (): Promise<Testimonial[]> => {
  if (!isSupabaseConfigured()) return fallbackTestimonials;

  const { data, error } = await createPublicClient()
    .from("testimonials")
    .select("id, quote, name, role, avatar_url, sort_order, is_published")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .returns<TestimonialRow[]>();

  if (error) {
    logFallback("getPublicTestimonials", error.message);
    return fallbackTestimonials;
  }
  return (data ?? []).map(mapTestimonial);
});

function mapAddon(row: ServiceAddonRow): Addon {
  return {
    id: row.id,
    name: row.name,
    price: row.price,
    group: row.group_key,
  };
}

export const getPublicAddons = cache(async (): Promise<Addon[]> => {
  if (!isSupabaseConfigured()) return fallbackAddons;

  const { data, error } = await createPublicClient()
    .from("service_addons")
    .select("id, name, price, group_key, sort_order, is_published")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .returns<ServiceAddonRow[]>();

  if (error) {
    logFallback("getPublicAddons", error.message);
    return fallbackAddons;
  }
  return (data ?? []).map(mapAddon);
});

/** Public service lookup for the contact form and service detail pages. */
export const getPublicService = cache(async (slug: string): Promise<Service | undefined> => {
  const all = await getPublicServices();
  return all.find((service) => service.slug === slug);
});
