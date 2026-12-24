import type { Metadata } from "next";
import { CatalogManager } from "@/components/admin/CatalogManager";
import { listAdminCarePlans } from "@/lib/admin/catalog-data";

export const metadata: Metadata = { title: "Care plans" };

export default async function AdminCarePlansPage() {
  const carePlans = await listAdminCarePlans();

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-serif text-2xl text-fg">Website care plans</h1>
        <p className="mt-1 text-sm text-faint">
          Monthly care plans shown on the homepage and Services page. Each plan lists its
          features, limits and exclusions so the public copy stays honest.
        </p>
      </header>
      <CatalogManager kind="care-plans" items={carePlans} />
    </div>
  );
}
