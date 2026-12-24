import type { Metadata } from "next";
import { CatalogManager } from "@/components/admin/CatalogManager";
import { listAdminServices } from "@/lib/admin/catalog-data";

export const metadata: Metadata = { title: "Services" };

export default async function AdminServicesPage() {
  const services = await listAdminServices();

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-serif text-2xl text-fg">Services</h1>
        <p className="mt-1 text-sm text-faint">
          Services shown on the homepage and Services page, and offered in the enquiry form.
          Unpublish a service to hide it without deleting it.
        </p>
      </header>
      <CatalogManager kind="services" items={services} />
    </div>
  );
}
