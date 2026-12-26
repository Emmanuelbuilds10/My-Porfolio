import { isSupabaseConfigured } from "@/lib/queries";
import { createAuthClient } from "@/lib/supabase/server";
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
 * Admin catalogue reads. The authenticated client is used so RLS lets the admin
 * see unpublished rows as well as published ones. Demo mode shows the static
 * defaults read-only, matching the rest of the admin.
 */

export interface AdminService extends Service {
  id: string;
  sortOrder: number;
  isPublished: boolean;
}

export interface AdminPackage extends Package {
  id: string;
  slug: string;
  sortOrder: number;
  isPublished: boolean;
}

export interface AdminAddon extends Addon {
  sortOrder: number;
  isPublished: boolean;
}

export interface AdminCarePlan extends CarePlan {
  id: string;
  slug: string;
  sortOrder: number;
  isPublished: boolean;
}

export interface AdminTestimonial extends Omit<Testimonial, "avatarUrl"> {
  id: string;
  avatarUrl: string;
  sortOrder: number;
  isPublished: boolean;
}

function mapServiceRow(row: ServiceRow): AdminService {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    shortTitle: row.short_title,
    tagline: row.tagline,
    icon: row.icon,
    what: row.what,
    who: row.who,
    included: row.included ?? [],
    receives: row.receives ?? [],
    sortOrder: row.sort_order,
    isPublished: row.is_published,
  };
}

function mapPackageRow(row: ServicePackageRow): AdminPackage {
  return {
    id: row.id,
    slug: row.slug,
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
    serviceSlug: row.service_slug ?? "",
    highlighted: row.is_highlighted || undefined,
    sortOrder: row.sort_order,
    isPublished: row.is_published,
  };
}

function mapAddonRow(row: ServiceAddonRow): AdminAddon {
  return {
    id: row.id,
    name: row.name,
    price: row.price,
    group: row.group_key,
    sortOrder: row.sort_order,
    isPublished: row.is_published,
  };
}

function mapCarePlanRow(row: CarePlanRow): AdminCarePlan {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    priceNgn: row.price_ngn,
    priceUsd: row.price_usd,
    description: row.description,
    features: row.features ?? [],
    limits: row.limits ?? [],
    excludes: row.excludes ?? [],
    highlighted: row.is_highlighted || undefined,
    sortOrder: row.sort_order,
    isPublished: row.is_published,
  };
}

function mapTestimonialRow(row: TestimonialRow): AdminTestimonial {
  return {
    id: row.id,
    quote: row.quote,
    name: row.name,
    role: row.role,
    avatarUrl: row.avatar_url ?? "",
    sortOrder: row.sort_order,
    isPublished: row.is_published,
  };
}

export async function listAdminServices(): Promise<AdminService[]> {
  if (!isSupabaseConfigured()) {
    return fallbackServices.map((item, index) => ({
      ...item,
      id: `demo-service-${item.slug}`,
      sortOrder: index + 1,
      isPublished: true,
    }));
  }

  const { data, error } = await (await createAuthClient())
    .from("services")
    .select("*")
    .order("sort_order", { ascending: true })
    .returns<ServiceRow[]>();

  if (error) {
    console.error("listAdminServices:", error.message);
    return [];
  }
  return (data ?? []).map(mapServiceRow);
}

export async function listAdminPackages(): Promise<AdminPackage[]> {
  if (!isSupabaseConfigured()) {
    return fallbackPackages.map((item, index) => ({
      ...item,
      id: `demo-package-${item.id}`,
      slug: item.id,
      sortOrder: index + 1,
      isPublished: true,
    }));
  }

  const { data, error } = await (await createAuthClient())
    .from("service_packages")
    .select("*")
    .order("sort_order", { ascending: true })
    .returns<ServicePackageRow[]>();

  if (error) {
    console.error("listAdminPackages:", error.message);
    return [];
  }
  return (data ?? []).map(mapPackageRow);
}

export async function listAdminAddons(): Promise<AdminAddon[]> {
  if (!isSupabaseConfigured()) {
    return fallbackAddons.map((item, index) => ({
      ...item,
      sortOrder: index + 1,
      isPublished: true,
    }));
  }

  const { data, error } = await (await createAuthClient())
    .from("service_addons")
    .select("*")
    .order("sort_order", { ascending: true })
    .returns<ServiceAddonRow[]>();

  if (error) {
    console.error("listAdminAddons:", error.message);
    return [];
  }
  return (data ?? []).map(mapAddonRow);
}

export async function listAdminCarePlans(): Promise<AdminCarePlan[]> {
  if (!isSupabaseConfigured()) {
    return fallbackCarePlans.map((item, index) => ({
      ...item,
      id: `demo-care-${item.id}`,
      slug: item.id,
      sortOrder: index + 1,
      isPublished: true,
    }));
  }

  const { data, error } = await (await createAuthClient())
    .from("care_plans")
    .select("*")
    .order("sort_order", { ascending: true })
    .returns<CarePlanRow[]>();

  if (error) {
    console.error("listAdminCarePlans:", error.message);
    return [];
  }
  return (data ?? []).map(mapCarePlanRow);
}

export async function listAdminTestimonials(): Promise<AdminTestimonial[]> {
  if (!isSupabaseConfigured()) {
    return fallbackTestimonials.map((item, index) => ({
      ...item,
      id: item.id,
      avatarUrl: item.avatarUrl ?? "",
      sortOrder: index + 1,
      isPublished: true,
    }));
  }

  const { data, error } = await (await createAuthClient())
    .from("testimonials")
    .select("*")
    .order("sort_order", { ascending: true })
    .returns<TestimonialRow[]>();

  if (error) {
    console.error("listAdminTestimonials:", error.message);
    return [];
  }
  return (data ?? []).map(mapTestimonialRow);
}
