"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useToast } from "@/components/admin/Toast";
import {
  deleteAddon,
  deleteCarePlan,
  deletePackage,
  deleteService,
  deleteTestimonial,
  saveAddon,
  saveCarePlan,
  savePackage,
  saveService,
  saveTestimonial,
  toggleAddonPublished,
  toggleCarePlanPublished,
  togglePackagePublished,
  toggleServicePublished,
  toggleTestimonialPublished,
} from "@/lib/admin/actions/catalog";
import type {
  AdminAddon,
  AdminCarePlan,
  AdminPackage,
  AdminService,
  AdminTestimonial,
} from "@/lib/admin/catalog-data";
import type { AddonValues, SaveResult, ServiceValues } from "@/lib/admin/schemas";
import { cn } from "@/lib/utils";

export type CatalogKind = "services" | "packages" | "add-ons" | "care-plans" | "testimonials";
export type CatalogItem =
  | AdminService
  | AdminPackage
  | AdminAddon
  | AdminCarePlan
  | AdminTestimonial;

type FieldType = "text" | "textarea" | "number" | "select" | "lines" | "checkbox";

interface FieldDef {
  name: string;
  label: string;
  type: FieldType;
  rows?: number;
  full?: boolean;
  placeholder?: string;
  help?: string;
  options?: { value: string; label: string }[];
}

interface CatalogConfig {
  singular: string;
  plural: string;
  fields: FieldDef[];
}

const ICON_OPTIONS = [
  "layout",
  "mouse-pointer-click",
  "files",
  "refresh-cw",
  "shopping-bag",
  "calendar-check",
  "life-buoy",
  "blocks",
  "palette",
  "smartphone",
  "wrench",
  "messages-square",
].map((value) => ({ value, label: value }));

const BASE_FIELDS: Record<Exclude<CatalogKind, "packages">, CatalogConfig> = {
  "add-ons": {
    singular: "Add-on",
    plural: "add-ons",
    fields: [
      { name: "name", label: "Add-on name", type: "text", placeholder: "e.g. Extra page" },
      { name: "price", label: "Price label", type: "text", placeholder: "e.g. ₦15,000 or from ₦150,000" },
      {
        name: "group",
        label: "Group",
        type: "select",
        full: true,
        options: [
          { value: "general", label: "General" },
          { value: "ecommerce", label: "E-commerce only" },
          { value: "custom", label: "Custom Web App only" },
        ],
      },
      { name: "sortOrder", label: "Sort order", type: "number" },
      { name: "isPublished", label: "Published on the public site", type: "checkbox" },
    ],
  },
  services: {
    singular: "Service",
    plural: "services",
    fields: [
      { name: "title", label: "Title", type: "text", placeholder: "e.g. Website Redesign" },
      { name: "slug", label: "Slug", type: "text", placeholder: "website-redesign", help: "Lowercase letters, numbers and hyphens. Used in the URL and contact form." },
      { name: "shortTitle", label: "Short label", type: "text", placeholder: "Website Redesign" },
      { name: "icon", label: "Icon", type: "select", options: ICON_OPTIONS },
      { name: "tagline", label: "Short tagline", type: "textarea", rows: 2, full: true },
      { name: "what", label: "What it is", type: "textarea", rows: 4, full: true },
      { name: "who", label: "Who needs it", type: "textarea", rows: 3, full: true },
      { name: "included", label: "What is included", type: "lines", rows: 5, full: true, help: "One item per line." },
      { name: "receives", label: "What you receive", type: "lines", rows: 4, full: true, help: "One item per line." },
      { name: "sortOrder", label: "Sort order", type: "number" },
      { name: "isPublished", label: "Published on the public site", type: "checkbox" },
    ],
  },
  "care-plans": {
    singular: "Care plan",
    plural: "care plans",
    fields: [
      { name: "name", label: "Plan name", type: "text", placeholder: "e.g. Standard" },
      { name: "slug", label: "Slug", type: "text", placeholder: "standard-care", help: "Lowercase letters, numbers and hyphens." },
      { name: "priceNgn", label: "Price (NGN)", type: "text", placeholder: "₦40,000" },
      { name: "priceUsd", label: "Price (USD)", type: "text", placeholder: "$65" },
      { name: "description", label: "Description", type: "textarea", rows: 2, full: true },
      { name: "features", label: "Features", type: "lines", rows: 5, full: true, help: "One item per line." },
      { name: "limits", label: "Limits", type: "lines", rows: 4, full: true, help: "One item per line. Say what the plan does not promise." },
      { name: "excludes", label: "Exclusions", type: "lines", rows: 3, full: true, help: "One item per line." },
      { name: "isHighlighted", label: "Highlight as most popular", type: "checkbox" },
      { name: "sortOrder", label: "Sort order", type: "number" },
      { name: "isPublished", label: "Published on the public site", type: "checkbox" },
    ],
  },
  testimonials: {
    singular: "Testimonial",
    plural: "testimonials",
    fields: [
      { name: "quote", label: "Quote", type: "textarea", rows: 4, full: true },
      { name: "name", label: "Client name", type: "text" },
      { name: "role", label: "Role or business", type: "text", placeholder: "Owner, Acme Stores" },
      { name: "avatarUrl", label: "Photo URL (optional)", type: "text", placeholder: "https://...", full: true },
      { name: "sortOrder", label: "Sort order", type: "number" },
      { name: "isPublished", label: "Published on the homepage", type: "checkbox" },
    ],
  },
};

function buildConfig(kind: CatalogKind, serviceOptions: { slug: string; title: string }[]): CatalogConfig {
  if (kind !== "packages") return BASE_FIELDS[kind];
  return {
    singular: "Package",
    plural: "packages",
    fields: [
      { name: "name", label: "Package name", type: "text", placeholder: "e.g. Business Website" },
      { name: "slug", label: "Slug", type: "text", placeholder: "business-website", help: "Lowercase letters, numbers and hyphens." },
      { name: "priceNgn", label: "Price (NGN)", type: "text", placeholder: "₦300,000" },
      { name: "priceUsd", label: "Price (USD)", type: "text", placeholder: "$500" },
      { name: "delivery", label: "Delivery time", type: "text", placeholder: "e.g. 2–3 weeks" },
      { name: "isFrom", label: "Show as “From” price", type: "checkbox" },
      { name: "isCustom", label: "Custom quote (no fixed price)", type: "checkbox" },
      { name: "description", label: "Description", type: "textarea", rows: 2, full: true },
      {
        name: "serviceSlug",
        label: "Related service",
        type: "select",
        full: true,
        options: [
          { value: "", label: "No linked service" },
          ...serviceOptions.map((service) => ({ value: service.slug, label: service.title })),
        ],
      },
      { name: "features", label: "Highlights", type: "lines", rows: 4, full: true, help: "One per line. The first 3 show on the card." },
      { name: "receives", label: "What the customer receives (optional)", type: "lines", rows: 3, full: true, help: "One item per line. Shown under More details." },
      { name: "limits", label: "More details", type: "lines", rows: 4, full: true, help: "3–4 short lines shown in the collapsible section." },
      { name: "excludes", label: "Package-specific exclusions (optional)", type: "lines", rows: 3, full: true, help: "One item per line. Common exclusions appear once below all cards." },
      { name: "isHighlighted", label: "Highlight as popular", type: "checkbox" },
      { name: "sortOrder", label: "Sort order", type: "number" },
      { name: "isPublished", label: "Published on the public site", type: "checkbox" },
    ],
  };
}

type FormValues = Record<string, string | boolean>;

const inputClass =
  "w-full rounded-button border border-line-strong bg-well px-3 py-2 text-sm text-fg outline-none transition-colors placeholder:text-faint focus:border-accent";

function raw(item: CatalogItem, name: string): unknown {
  return (item as unknown as Record<string, unknown>)[name];
}

function str(value: string | boolean | undefined): string {
  return typeof value === "string" ? value.trim() : "";
}

function lines(value: string | boolean | undefined): string[] {
  return str(value)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function bool(value: string | boolean | undefined): boolean {
  return value === true;
}

function num(value: string | boolean | undefined): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.trunc(parsed) : 0;
}

function displayName(kind: CatalogKind, item: CatalogItem): string {
  if (kind === "services") return String(raw(item, "title") ?? "");
  return String(raw(item, "name") ?? "");
}

function displaySubtitle(kind: CatalogKind, item: CatalogItem): string {
  if (kind === "services") {
    return `/${String(raw(item, "slug") ?? "")} · ${String(raw(item, "tagline") ?? "")}`;
  }
  if (kind === "packages") {
    const custom = raw(item, "custom") === true;
    const price = custom
      ? "Custom quote"
      : `${String(raw(item, "priceNgn") ?? "")} / ${String(raw(item, "priceUsd") ?? "")}`;
    const delivery = String(raw(item, "delivery") ?? "");
    return `/${String(raw(item, "slug") ?? "")} · ${price}${delivery ? ` · ${delivery}` : ""}`;
  }
  if (kind === "add-ons") {
    return `${String(raw(item, "group") ?? "")} · ${String(raw(item, "price") ?? "")}`;
  }
  if (kind === "care-plans") {
    return `/${String(raw(item, "slug") ?? "")} · ${String(raw(item, "priceNgn") ?? "")} / ${String(raw(item, "priceUsd") ?? "")}`;
  }
  return `${String(raw(item, "role") ?? "")} · “${String(raw(item, "quote") ?? "").slice(0, 90)}${String(raw(item, "quote") ?? "").length > 90 ? "…" : ""}”`;
}

interface CatalogManagerProps {
  kind: CatalogKind;
  items: CatalogItem[];
  serviceOptions?: { slug: string; title: string }[];
}

export function CatalogManager({ kind, items, serviceOptions = [] }: CatalogManagerProps) {
  const router = useRouter();
  const toast = useToast();
  const config = buildConfig(kind, serviceOptions);

  const [editingId, setEditingId] = useState<string | "new" | null>(null);
  const [values, setValues] = useState<FormValues>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<CatalogItem | null>(null);

  const nextSortOrder =
    items.reduce((max, item) => Math.max(max, Number(raw(item, "sortOrder")) || 0), 0) + 1;

  function openNew() {
    const initial: FormValues = {};
    for (const field of config.fields) {
      if (field.type === "checkbox") {
        initial[field.name] = field.name === "isPublished";
      } else if (field.type === "number") {
        initial[field.name] = String(nextSortOrder);
      } else if (field.type === "select") {
        initial[field.name] =
          field.name === "icon" ? "layout" : field.options?.[0]?.value ?? "";
      } else {
        initial[field.name] = "";
      }
    }
    setValues(initial);
    setErrors({});
    setFormError("");
    setEditingId("new");
  }

  function openEdit(item: CatalogItem) {
    const initial: FormValues = {};
    for (const field of config.fields) {
      const value = raw(item, field.name);
      if (field.type === "checkbox") initial[field.name] = value === true;
      else if (field.type === "lines") initial[field.name] = Array.isArray(value) ? value.join("\n") : "";
      else initial[field.name] = value == null ? "" : String(value);
    }
    setValues(initial);
    setErrors({});
    setFormError("");
    setEditingId(item.id);
  }

  function update(name: string, value: string | boolean) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function persist(): Promise<SaveResult> {
    const id = editingId && editingId !== "new" ? editingId : undefined;
    if (kind === "services") {
      return saveService({
        id,
        slug: str(values.slug),
        title: str(values.title),
        shortTitle: str(values.shortTitle),
        tagline: str(values.tagline),
        icon: (str(values.icon) || "layout") as NonNullable<ServiceValues["icon"]>,
        what: str(values.what),
        who: str(values.who),
        included: lines(values.included),
        receives: lines(values.receives),
        sortOrder: num(values.sortOrder),
        isPublished: bool(values.isPublished),
      });
    }
    if (kind === "packages") {
      return savePackage({
        id,
        slug: str(values.slug),
        name: str(values.name),
        priceNgn: str(values.priceNgn),
        priceUsd: str(values.priceUsd),
        delivery: str(values.delivery),
        isFrom: bool(values.isFrom),
        isCustom: bool(values.isCustom),
        description: str(values.description),
        features: lines(values.features),
        receives: lines(values.receives),
        limits: lines(values.limits),
        excludes: lines(values.excludes),
        serviceSlug: str(values.serviceSlug),
        isHighlighted: bool(values.isHighlighted),
        sortOrder: num(values.sortOrder),
        isPublished: bool(values.isPublished),
      });
    }
    if (kind === "add-ons") {
      return saveAddon({
        id,
        name: str(values.name),
        price: str(values.price),
        group: (str(values.group) || "general") as NonNullable<AddonValues["group"]>,
        sortOrder: num(values.sortOrder),
        isPublished: bool(values.isPublished),
      });
    }
    if (kind === "care-plans") {
      return saveCarePlan({
        id,
        slug: str(values.slug),
        name: str(values.name),
        priceNgn: str(values.priceNgn),
        priceUsd: str(values.priceUsd),
        description: str(values.description),
        features: lines(values.features),
        limits: lines(values.limits),
        excludes: lines(values.excludes),
        isHighlighted: bool(values.isHighlighted),
        sortOrder: num(values.sortOrder),
        isPublished: bool(values.isPublished),
      });
    }
    return saveTestimonial({
      id,
      quote: str(values.quote),
      name: str(values.name),
      role: str(values.role),
      avatarUrl: str(values.avatarUrl),
      sortOrder: num(values.sortOrder),
      isPublished: bool(values.isPublished),
    });
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setErrors({});
    setFormError("");
    const result = await persist();
    setSaving(false);
    if (!result.ok) {
      setErrors(result.fieldErrors ?? {});
      setFormError(result.message);
      toast.error(result.message);
      return;
    }
    toast.success(result.message);
    setEditingId(null);
    router.refresh();
  }

  async function togglePublished(item: CatalogItem) {
    const next = !(raw(item, "isPublished") === true);
    setBusyId(`toggle:${item.id}`);
    const result =
      kind === "services"
        ? await toggleServicePublished(item.id, next)
        : kind === "packages"
          ? await togglePackagePublished(item.id, next)
          : kind === "add-ons"
            ? await toggleAddonPublished(item.id, next)
            : kind === "care-plans"
            ? await toggleCarePlanPublished(item.id, next)
            : await toggleTestimonialPublished(item.id, next);
    setBusyId(null);
    if (result.ok) {
      toast.success(result.message);
      router.refresh();
    } else {
      toast.error(result.message);
    }
  }

  async function confirmDelete() {
    if (!deleting) return;
    setBusyId(`delete:${deleting.id}`);
    const result =
      kind === "services"
        ? await deleteService(deleting.id)
        : kind === "packages"
          ? await deletePackage(deleting.id)
          : kind === "add-ons"
            ? await deleteAddon(deleting.id)
            : kind === "care-plans"
            ? await deleteCarePlan(deleting.id)
            : await deleteTestimonial(deleting.id);
    setBusyId(null);
    if (result.ok) {
      toast.success(result.message);
      setDeleting(null);
      if (editingId === deleting.id) setEditingId(null);
      router.refresh();
    } else {
      toast.error(result.message);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-faint">
          {items.length} {items.length === 1 ? config.singular.toLowerCase() : config.plural}
        </p>
        <Button onClick={openNew} size="sm">
          <Plus aria-hidden className="size-4" />
          Add {config.singular.toLowerCase()}
        </Button>
      </div>

      {editingId !== null ? (
        <form
          onSubmit={submit}
          className="flex flex-col gap-5 rounded-card border border-accent/50 bg-panel/50 p-5"
        >
          <h2 className="font-serif text-xl text-fg">
            {editingId === "new" ? `New ${config.singular.toLowerCase()}` : `Edit ${config.singular.toLowerCase()}`}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {config.fields.map((field) => (
              <Field
                key={field.name}
                field={field}
                value={values[field.name]}
                error={errors[field.name]}
                onChange={(value) => update(field.name, value)}
              />
            ))}
          </div>

          {formError ? (
            <p role="alert" className="rounded-button border border-danger/40 bg-danger-soft px-3 py-2 text-sm text-danger">
              {formError}
            </p>
          ) : null}

          <div className="flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => setEditingId(null)} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              {editingId === "new" ? `Create ${config.singular.toLowerCase()}` : "Save changes"}
            </Button>
          </div>
        </form>
      ) : null}

      {items.length === 0 ? (
        <p className="rounded-card border border-line bg-panel/40 px-5 py-8 text-center text-sm text-muted">
          No {config.plural} yet. Use “Add {config.singular.toLowerCase()}” to create one.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {items.map((item) => {
            const published = raw(item, "isPublished") === true;
            return (
              <li
                key={item.id}
                className="flex flex-wrap items-start justify-between gap-3 rounded-card border border-line bg-panel/40 p-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-fg">{displayName(kind, item)}</p>
                    <span
                      className={cn(
                        "inline-flex items-center rounded-pill px-2.5 py-1 text-[11px] leading-none font-medium",
                        published
                          ? "bg-success-soft text-success"
                          : "bg-panel text-muted ring-1 ring-line-strong",
                      )}
                    >
                      {published ? "Published" : "Draft"}
                    </span>
                    {raw(item, "highlighted") === true || raw(item, "isHighlighted") === true ? (
                      <span className="rounded-pill bg-accent-soft px-2.5 py-1 text-[11px] leading-none font-medium text-accent-text">
                        Highlighted
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 break-words text-xs text-faint">{displaySubtitle(kind, item)}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    loading={busyId === `toggle:${item.id}`}
                    disabled={busyId !== null}
                    onClick={() => void togglePublished(item)}
                  >
                    {published ? "Unpublish" : "Publish"}
                  </Button>
                  <Button size="sm" variant="secondary" onClick={() => openEdit(item)}>
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setDeleting(item)}
                    title={`Delete ${displayName(kind, item)}`}
                  >
                    <Trash2 aria-hidden className="size-3.5" />
                    <span className="sr-only">Delete {displayName(kind, item)}</span>
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <ConfirmDialog
        open={deleting !== null}
        title={`Delete “${deleting ? displayName(kind, deleting) : ""}”?`}
        description="This permanently removes it from the admin and the public site. It cannot be undone."
        pending={busyId === `delete:${deleting?.id ?? ""}`}
        onCancel={() => setDeleting(null)}
        onConfirm={() => void confirmDelete()}
      />
    </div>
  );
}

function Field({
  field,
  value,
  error,
  onChange,
}: {
  field: FieldDef;
  value: string | boolean | undefined;
  error?: string;
  onChange: (value: string | boolean) => void;
}) {
  const wrapperClass = cn("flex flex-col gap-1.5", field.full && "sm:col-span-2");

  if (field.type === "checkbox") {
    return (
      <label className={cn("flex items-start gap-2.5 text-sm text-muted sm:col-span-2")}>
        <input
          type="checkbox"
          checked={value === true}
          onChange={(event) => onChange(event.target.checked)}
          className="mt-0.5 size-4 accent-[var(--color-accent)]"
        />
        <span>{field.label}</span>
      </label>
    );
  }

  return (
    <label className={wrapperClass}>
      <span className="text-[11px] font-medium tracking-[0.14em] text-faint uppercase">
        {field.label}
      </span>

      {field.type === "textarea" || field.type === "lines" ? (
        <textarea
          value={typeof value === "string" ? value : ""}
          onChange={(event) => onChange(event.target.value)}
          rows={field.rows ?? 3}
          placeholder={field.placeholder}
          className={cn(inputClass, "resize-y leading-6")}
        />
      ) : field.type === "select" ? (
        <Select
          compact
          value={typeof value === "string" ? value : ""}
          onChange={onChange}
          options={field.options ?? []}
          aria-label={field.label}
        />
      ) : (
        <input
          type={field.type === "number" ? "number" : "text"}
          min={field.type === "number" ? 0 : undefined}
          max={field.type === "number" ? 999 : undefined}
          value={typeof value === "string" ? value : ""}
          onChange={(event) => onChange(event.target.value)}
          placeholder={field.placeholder}
          className={inputClass}
        />
      )}

      {field.help && !error ? <span className="text-xs text-faint">{field.help}</span> : null}
      {error ? <span className="text-xs text-danger">{error}</span> : null}
    </label>
  );
}
