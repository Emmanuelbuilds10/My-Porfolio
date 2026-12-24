import type { Metadata } from "next";
import { CatalogManager } from "@/components/admin/CatalogManager";
import { listAdminPackages, listAdminServices } from "@/lib/admin/catalog-data";

export const metadata: Metadata = { title: "Packages & pricing" };

export default async function AdminPackagesPage() {
  const [packages, services] = await Promise.all([listAdminPackages(), listAdminServices()]);
  const serviceOptions = services.map((service) => ({
    slug: service.slug,
    title: service.title,
  }));

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-serif text-2xl text-fg">Service packages</h1>
        <p className="mt-1 text-sm text-faint">
          Package pricing, features, limits and exclusions. These cards appear on the Services
          page, and package prices are used in the homepage starting price and the enquiry form
          budget list.
        </p>
      </header>
      <CatalogManager kind="packages" items={packages} serviceOptions={serviceOptions} />
    </div>
  );
}
