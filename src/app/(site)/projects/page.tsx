import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SearchInput } from "@/components/ui/SearchInput";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { Pagination } from "@/components/ui/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/content/ProjectCard";
import { HERO_ART } from "@/lib/hero-image";
import { buildQueryHref, firstParam, PAGE_SIZE, parsePage } from "@/lib/pagination";
import { getProjects, getTechFilters } from "@/lib/queries";
import { groupProjects } from "@/lib/project-groups";
import { pageOpenGraph } from "@/lib/seo";
import { site } from "@/lib/site";
import type { ProjectStatus } from "@/lib/types";

export const metadata: Metadata = {
  title: "Projects",
  description: site.projectsHeroSubtitle,
  alternates: { canonical: "/projects" },
  openGraph: pageOpenGraph("Projects", site.projectsHeroSubtitle, "/projects"),
};

/** Status chips offered on the index — "archived" stays reachable by URL only. */
const STATUS_FILTERS: { label: string; value: ProjectStatus | "" }[] = [
  { label: "Any status", value: "" },
  { label: "Live", value: "live" },
  { label: "In progress", value: "in-progress" },
];

function parseStatus(value: string): ProjectStatus | undefined {
  return value === "live" || value === "in-progress" || value === "archived"
    ? value
    : undefined;
}

interface ProjectsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const params = await searchParams;
  const tech = firstParam(params.tech);
  const statusParam = firstParam(params.status);
  const status = parseStatus(statusParam);
  const q = firstParam(params.q).trim();
  const page = parsePage(params.page);

  const [techFilters, initialResult] = await Promise.all([
    getTechFilters(),
    getProjects({ tech, status, q, page, pageSize: PAGE_SIZE }),
  ]);
  let result = initialResult;
  if (result.total > 0 && page > result.totalPages) {
    result = await getProjects({
      tech,
      status,
      q,
      page: result.totalPages,
      pageSize: PAGE_SIZE,
    });
  }

  const { items, total, totalPages, page: currentPage } = result;
  const filtered = Boolean(tech || status || q);
  const groups = groupProjects(items);

  return (
    <>
      <PageHero
        title="Projects"
        subtitle={site.projectsHeroSubtitle}
        imageUrl={HERO_ART.projects}
        priority
      />

      <Container className="mt-section">
        <div className="flex flex-col items-center gap-6">
          <SearchInput action="/projects" defaultValue={q} placeholder="Search projects" />

          <div
            role="group"
            aria-label="Filter by technology"
            className="flex flex-wrap justify-center gap-2"
          >
            <CategoryChip
              label="All tech"
              href={buildQueryHref("/projects", { status, q })}
              active={!tech}
            />
            {techFilters.map((filter) => (
              <CategoryChip
                key={filter.tech}
                label={filter.tech}
                href={buildQueryHref("/projects", { tech: filter.tech, status, q })}
                active={filter.tech === tech}
              />
            ))}
          </div>

          <div
            role="group"
            aria-label="Filter by project status"
            className="flex flex-wrap justify-center gap-2"
          >
            {STATUS_FILTERS.map((filter) => (
              <CategoryChip
                key={filter.label}
                label={filter.label}
                href={buildQueryHref("/projects", {
                  tech,
                  status: filter.value,
                  q,
                })}
                active={status === (filter.value || undefined)}
              />
            ))}
          </div>
        </div>

        <p className="mt-8 text-sm text-faint" aria-live="polite">
          Showing {total} {total === 1 ? "project" : "projects"}
        </p>

        {items.length > 0 ? (
          <div
            key={`${tech}-${status}-${q}-${currentPage}`}
            className="mt-6 space-y-10 md:space-y-12"
          >
            {groups.map((group) => (
              <section key={group.id} aria-labelledby={`project-group-${group.id}`}>
                <h2
                  id={`project-group-${group.id}`}
                  className="font-serif text-[clamp(1.3rem,2.4vw,1.6rem)] leading-snug text-fg"
                >
                  {group.title}
                </h2>
                <div className="mt-5 grid gap-card sm:grid-cols-2 lg:grid-cols-3">
                  {group.projects.map((project, index) => (
                    <Reveal key={project.id} delay={(index % 3) * 70} className="h-full">
                      <ProjectCard project={project} />
                    </Reveal>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <EmptyState
            className="mt-6"
            title="No projects found"
            description={
              filtered
                ? "Nothing matches those filters yet. Try a different search or clear the filters."
                : "Projects are on their way. Check back soon."
            }
            action={
              filtered ? (
                <ButtonLink href="/projects" variant="secondary">
                  Clear filters
                </ButtonLink>
              ) : null
            }
          />
        )}

        <div className="mt-section flex flex-col items-center gap-4 rounded-card border border-line bg-veil px-6 py-10 text-center">
          <h2 className="font-serif text-[clamp(1.4rem,2.8vw,1.9rem)] text-fg">
            Want a website like these for your business?
          </h2>
          <p className="max-w-[460px] text-sm leading-7 text-muted">
            Tell me what you need and I will reply with clear next steps, a timeline and a quote.
          </p>
          <ButtonLink href="/contact" className="mt-2">
            Start a Project
          </ButtonLink>
        </div>

        <Pagination
          className="mt-12"
          page={currentPage}
          total={totalPages}
          hrefFor={(target) =>
            buildQueryHref("/projects", {
              tech,
              status: statusParam,
              q,
              page: target,
            })
          }
        />
      </Container>
    </>
  );
}
