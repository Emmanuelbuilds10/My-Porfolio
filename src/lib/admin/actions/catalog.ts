"use server";

import { revalidatePath } from "next/cache";
import { adminGuard } from "@/lib/admin/guard";
import {
  addonSchema,
  carePlanSchema,
  invalid,
  packageSchema,
  serviceSchema,
  testimonialSchema,
  type AddonValues,
  type CarePlanValues,
  type PackageValues,
  type SaveResult,
  type ServiceValues,
  type TestimonialValues,
} from "@/lib/admin/schemas";
import { createAuthClient } from "@/lib/supabase/server";

type AuthClient = Awaited<ReturnType<typeof createAuthClient>>;
type CatalogTable =
  | "services"
  | "service_packages"
  | "service_addons"
  | "care_plans"
  | "testimonials";

function fail(message: string): SaveResult {
  return { ok: false, message };
}

function describeError(error: { message: string; code?: string }) {
  if (error.code === "23505") return "That slug is already in use. Pick another one.";
  if (error.code === "42P01" || /does not exist/i.test(error.message)) {
    return "The catalogue tables are missing. Run the database migrations first.";
  }
  return error.message;
}

/** Every public place a catalogue change can touch. */
function revalidateCatalog() {
  revalidatePath("/");
  revalidatePath("/services", "layout");
  revalidatePath("/contact");
  revalidatePath("/admin", "layout");
}

async function resolveSortOrder(
  supabase: AuthClient,
  table: CatalogTable,
  requested: number,
  editing: boolean,
): Promise<number> {
  if (editing || requested > 0) return requested;
  const { data: last } = await supabase
    .from(table)
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle<{ sort_order: number }>();
  return (last?.sort_order ?? 0) + 1;
}

async function runSave(
  table: CatalogTable,
  id: string | undefined,
  row: Record<string, unknown>,
  sortOrder: number,
  singular: string,
): Promise<SaveResult> {
  const supabase = await createAuthClient();

  if (id) {
    const { error } = await supabase
      .from(table)
      .update({ ...row, sort_order: sortOrder })
      .eq("id", id);
    if (error) return fail(describeError(error));
    revalidateCatalog();
    return { ok: true, message: `${singular} saved.`, id };
  }

  const order = await resolveSortOrder(supabase, table, sortOrder, false);
  const { data, error } = await supabase
    .from(table)
    .insert({ ...row, sort_order: order })
    .select("id")
    .single<{ id: string }>();
  if (error) return fail(describeError(error));

  revalidateCatalog();
  return { ok: true, message: `${singular} created.`, id: data.id };
}

async function setPublished(
  table: CatalogTable,
  id: string,
  isPublished: boolean,
  singular: string,
): Promise<SaveResult> {
  const denied = await adminGuard();
  if (denied) return denied;

  const { error } = await (await createAuthClient())
    .from(table)
    .update({ is_published: isPublished })
    .eq("id", id);
  if (error) return fail(describeError(error));

  revalidateCatalog();
  return {
    ok: true,
    message: isPublished ? `${singular} published.` : `${singular} unpublished.`,
  };
}

async function removeRow(
  table: CatalogTable,
  id: string,
  singular: string,
): Promise<SaveResult> {
  const denied = await adminGuard();
  if (denied) return denied;

  const { error } = await (await createAuthClient()).from(table).delete().eq("id", id);
  if (error) return fail(describeError(error));

  revalidateCatalog();
  return { ok: true, message: `${singular} deleted.` };
}

/* ------------------------------- Services ------------------------------- */

export async function saveService(values: ServiceValues): Promise<SaveResult> {
  const denied = await adminGuard();
  if (denied) return denied;

  const parsed = serviceSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error);
  const data = parsed.data;

  return runSave(
    "services",
    data.id,
    {
      slug: data.slug,
      title: data.title,
      short_title: data.shortTitle,
      tagline: data.tagline,
      icon: data.icon,
      what: data.what,
      who: data.who,
      included: data.included,
      receives: data.receives,
      is_published: data.isPublished,
    },
    data.sortOrder,
    "Service",
  );
}

export async function toggleServicePublished(id: string, isPublished: boolean) {
  return setPublished("services", id, isPublished, "Service");
}

export async function deleteService(id: string) {
  return removeRow("services", id, "Service");
}

/* ------------------------------- Packages ------------------------------- */

export async function savePackage(values: PackageValues): Promise<SaveResult> {
  const denied = await adminGuard();
  if (denied) return denied;

  const parsed = packageSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error);
  const data = parsed.data;

  return runSave(
    "service_packages",
    data.id,
    {
      slug: data.slug,
      name: data.name,
      price_ngn: data.priceNgn,
      price_usd: data.priceUsd,
      delivery: data.delivery,
      is_from: data.isFrom,
      is_custom: data.isCustom,
      description: data.description,
      features: data.features,
      receives: data.receives,
      limits: data.limits,
      excludes: data.excludes,
      service_slug: data.serviceSlug || null,
      is_highlighted: data.isHighlighted,
      is_published: data.isPublished,
    },
    data.sortOrder,
    "Package",
  );
}

export async function togglePackagePublished(id: string, isPublished: boolean) {
  return setPublished("service_packages", id, isPublished, "Package");
}

export async function deletePackage(id: string) {
  return removeRow("service_packages", id, "Package");
}

/* -------------------------------- Add-ons -------------------------------- */

export async function saveAddon(values: AddonValues): Promise<SaveResult> {
  const denied = await adminGuard();
  if (denied) return denied;

  const parsed = addonSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error);
  const data = parsed.data;

  return runSave(
    "service_addons",
    data.id,
    {
      name: data.name,
      price: data.price,
      group_key: data.group,
      is_published: data.isPublished,
    },
    data.sortOrder,
    "Add-on",
  );
}

export async function toggleAddonPublished(id: string, isPublished: boolean) {
  return setPublished("service_addons", id, isPublished, "Add-on");
}

export async function deleteAddon(id: string) {
  return removeRow("service_addons", id, "Add-on");
}

/* ------------------------------ Care plans ------------------------------ */

export async function saveCarePlan(values: CarePlanValues): Promise<SaveResult> {
  const denied = await adminGuard();
  if (denied) return denied;

  const parsed = carePlanSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error);
  const data = parsed.data;

  return runSave(
    "care_plans",
    data.id,
    {
      slug: data.slug,
      name: data.name,
      price_ngn: data.priceNgn,
      price_usd: data.priceUsd,
      description: data.description,
      features: data.features,
      limits: data.limits,
      excludes: data.excludes,
      is_highlighted: data.isHighlighted,
      is_published: data.isPublished,
    },
    data.sortOrder,
    "Care plan",
  );
}

export async function toggleCarePlanPublished(id: string, isPublished: boolean) {
  return setPublished("care_plans", id, isPublished, "Care plan");
}

export async function deleteCarePlan(id: string) {
  return removeRow("care_plans", id, "Care plan");
}

/* ----------------------------- Testimonials ----------------------------- */

export async function saveTestimonial(values: TestimonialValues): Promise<SaveResult> {
  const denied = await adminGuard();
  if (denied) return denied;

  const parsed = testimonialSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error);
  const data = parsed.data;

  return runSave(
    "testimonials",
    data.id,
    {
      quote: data.quote,
      name: data.name,
      role: data.role,
      avatar_url: data.avatarUrl || null,
      is_published: data.isPublished,
    },
    data.sortOrder,
    "Testimonial",
  );
}

export async function toggleTestimonialPublished(id: string, isPublished: boolean) {
  return setPublished("testimonials", id, isPublished, "Testimonial");
}

export async function deleteTestimonial(id: string) {
  return removeRow("testimonials", id, "Testimonial");
}
