import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { CoverImage } from "@/components/ui/CoverImage";
import { StatusBadge } from "@/components/admin/Badges";
import { ContentRowActions } from "@/components/admin/ContentRowActions";
import { listAdminContent } from "@/lib/admin/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Projects" };

function formatDate(value: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function AdminProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ featured?: string }>;
}) {
  const { featured } = await searchParams;
  const featuredOnly = featured === "1";
  const { items, total } = await listAdminContent({
    tab: featuredOnly ? "landing" : "project",
    page: 1,
    pageSize: 100,
  });

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl text-fg">Portfolio projects</h1>
          <p className="mt-1 max-w-[640px] text-sm text-faint">
            Create, edit, publish, unpublish and delete projects. Star a published project to show
            it in “Selected Work” on the homepage.
          </p>
        </div>
        <ButtonLink href="/admin/new?type=project">
          <Plus aria-hidden className="size-4" />
          New project
        </ButtonLink>
      </header>

      <nav aria-label="Project filters" className="flex flex-wrap items-center gap-2">
        <Link
          href="/admin/projects"
          className={cn(
            "rounded-button px-3 py-1.5 text-xs transition-colors",
            !featuredOnly
              ? "bg-accent-soft text-accent-text"
              : "border border-line text-muted hover:text-fg",
          )}
        >
          All projects
        </Link>
        <Link
          href="/admin/projects?featured=1"
          className={cn(
            "rounded-button px-3 py-1.5 text-xs transition-colors",
            featuredOnly
              ? "bg-accent-soft text-accent-text"
              : "border border-line text-muted hover:text-fg",
          )}
        >
          Featured on homepage
        </Link>
        <span className="ml-auto text-xs text-faint">
          {total} project{total === 1 ? "" : "s"}
        </span>
      </nav>

      {items.length === 0 ? (
        <p className="rounded-card border border-line bg-panel/40 px-5 py-8 text-center text-sm text-muted">
          {featuredOnly
            ? "No projects are featured on the homepage yet. Open a project and tick “Show on landing page”, or use the star."
            : "No projects yet. Use “New project” to create the first one."}
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex flex-wrap items-center gap-4 rounded-card border border-line bg-panel/40 p-4"
            >
              <div className="w-16 shrink-0">
                <CoverImage src={item.coverImageUrl} alt="" ratio="square" sizes="64px" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/admin/${item.id}/edit`}
                    className="font-medium text-fg transition-colors hover:text-accent-text"
                  >
                    {item.title}
                  </Link>
                  <StatusBadge status={item.publishStatus} />
                  {item.featured ? (
                    <span className="rounded-pill bg-accent-soft px-2.5 py-1 text-[11px] leading-none font-medium text-accent-text">
                      Featured on homepage
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-xs text-faint">
                  /projects/{item.slug} · Published {formatDate(item.publishedAt)} · Updated{" "}
                  {formatDate(item.updatedAt)}
                </p>
              </div>

              <ContentRowActions
                id={item.id}
                title={item.title}
                type={item.type}
                slug={item.slug}
                publishStatus={item.publishStatus}
                featured={item.featured}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
