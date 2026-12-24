import type { Metadata } from "next";
import { CatalogManager } from "@/components/admin/CatalogManager";
import { listAdminTestimonials } from "@/lib/admin/catalog-data";

export const metadata: Metadata = { title: "Testimonials" };

export default async function AdminTestimonialsPage() {
  const testimonials = await listAdminTestimonials();

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-serif text-2xl text-fg">Testimonials</h1>
        <p className="mt-1 text-sm text-faint">
          Real client quotes only. Published testimonials appear in the homepage carousel; with
          none published, the section stays hidden.
        </p>
      </header>
      <CatalogManager kind="testimonials" items={testimonials} />
    </div>
  );
}
