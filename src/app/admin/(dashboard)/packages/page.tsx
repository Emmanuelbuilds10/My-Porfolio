import type { Metadata } from "next";
import { CatalogManager } from "@/components/admin/CatalogManager";
import { listAdminAddons, listAdminPackages, listAdminServices } from "@/lib/admin/catalog-data";

export const metadata: Metadata = { title: "Packages & pricing" };

export default async function AdminPackagesPage() {
  const [packages, services, addons] = await Promise.all([
    listAdminPackages(),
    listAdminServices(),
    listAdminAddons(),
  ]);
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

      <section className="mt-10 border-t border-line pt-8">
        <header>
          <h2 className="font-serif text-xl text-fg">Shared add-ons</h2>
          <p className="mt-1 text-sm text-faint">
            These appear once in the add-ons table below the package cards on the Services page.
          </p>
        </header>
        <div className="mt-5">
          <CatalogManager kind="add-ons" items={addons} />
        </div>
      </section>
    </div>
  );
}
