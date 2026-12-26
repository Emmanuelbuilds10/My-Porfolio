import type { ContentItem } from "@/lib/types";

/** The two labelled groups used on the Projects index. */
export const PROJECT_GROUPS = [
  { id: "ui-ux-case-studies", title: "UI/UX case studies" },
  { id: "websites-web-apps", title: "Websites and web apps I've built" },
] as const;

export type ProjectGroupId = (typeof PROJECT_GROUPS)[number]["id"];

/** Project titles that belong in the UI/UX case studies group. */
const UI_UX_TITLES = ["medical care app", "savings dashboard", "veneo"];

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

/** Case studies are matched by title or slug so small slug changes are safe. */
export function projectGroupId(project: ContentItem): ProjectGroupId {
  const haystacks = [normalize(project.title), normalize(project.slug)];
  const isCaseStudy = UI_UX_TITLES.some((title) =>
    haystacks.some((value) => value.includes(title)),
  );
  return isCaseStudy ? "ui-ux-case-studies" : "websites-web-apps";
}

/** Split the current filtered page of projects into the two visible groups. */
export function groupProjects(projects: ContentItem[]) {
  return PROJECT_GROUPS.map((group) => ({
    ...group,
    projects: projects.filter((project) => projectGroupId(project) === group.id),
  })).filter((group) => group.projects.length > 0);
}
