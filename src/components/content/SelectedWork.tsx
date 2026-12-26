import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CoverImage } from "@/components/ui/CoverImage";
import { EmptyState } from "@/components/ui/EmptyState";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { WorkCard } from "@/components/content/WorkCard";
import { listLandingImages } from "@/lib/admin/data";
import { getFeaturedProjects, getProjects } from "@/lib/queries";
import { site } from "@/lib/site";
import type { ContentItem } from "@/lib/types";
import { cn } from "@/lib/utils";

/** How many selected project tiles the landing grid shows. */
const WORK_COUNT = 3;

/**
 * Decorative, looping rows of covers under the grid.
 *
 * Two sources, in priority order:
 *   1. `landing_images` — tiles the admin curates in Admin → Landing carousel.
 *   2. published project covers, when the admin hasn't filled the strip yet.
 *
 * Two rows are drawn: the top one drifts left, the one under it drifts right,
 * so the pair reads as a single band rather than a mirrored copy.
 *
 * Only unique images are drawn, so the same picture never sits next to itself.
 * Renders nothing until there are at least two unique tiles. Purely
 * presentational, hence `aria-hidden` (the managed tiles carry real alt text in
 * the admin only).
 */
const MARQUEE_MINIMUM = 2;

/** ~12 tiles are enough to fill one animation half on a wide screen. */
const STRIP_FILL_TILES = 12;

interface MarqueeTile {
  key: string;
  src: string;
}

/** Drop empty and repeated image URLs while keeping the admin's order. */
function uniqueTiles(images: { key: string; src: string }[]): MarqueeTile[] {
  const seen = new Set<string>();
  const result: MarqueeTile[] = [];
  for (const image of images) {
    const src = image.src.trim();
    if (!src || seen.has(src)) continue;
    seen.add(src);
    result.push({ key: image.key, src });
  }
  return result;
}

/** One full-width drifting strip. Each half repeats the unique tiles enough to
 * cover a wide screen, and holds the same content twice so the -50% keyframe
 * shift loops without a jump. */
function CoverStrip({
  tiles,
  reverse = false,
  className,
}: {
  tiles: MarqueeTile[];
  reverse?: boolean;
  className?: string;
}) {
  const repeats = Math.max(1, Math.ceil(STRIP_FILL_TILES / tiles.length));
  const half = Array.from({ length: repeats }, () => tiles).flat();
  const track = [...half, ...half];
  // Keep the old visual speed: about six seconds per tile.
  const duration = 6 * tiles.length * repeats;

  return (
    <div
      aria-hidden
      className={cn(
        "overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]",
        className,
      )}
    >
      <div
        className={cn("flex w-max", reverse ? "animate-marquee-reverse" : "animate-marquee")}
        style={{ animationDuration: `${duration}s` }}
      >
        {track.map((tile, index) => (
          <div key={`${tile.key}-${index}`} className="mr-4 w-40 shrink-0 md:mr-6 md:w-48">
            <CoverImage src={tile.src} alt="" ratio="card" sizes="192px" />
          </div>
        ))}
      </div>
    </div>
  );
}

function CoverMarquee({
  projects,
  managed,
}: {
  projects: ContentItem[];
  managed: { id: string; imageUrl: string }[];
}) {
  const managedTiles = uniqueTiles(
    managed.map((image) => ({ key: image.id, src: image.imageUrl })),
  );
  const projectTiles = uniqueTiles(
    projects
      .filter((project) => project.coverImageUrl)
      .slice(0, 12)
      .map((project) => ({ key: project.id, src: project.coverImageUrl! })),
  );

  const tiles = managedTiles.length >= MARQUEE_MINIMUM ? managedTiles : projectTiles;
  if (tiles.length < MARQUEE_MINIMUM) return null;

  // The lower strip starts one tile later so the two rows never line up into
  // an obvious mirror of each other.
  const offset = [...tiles.slice(1), ...tiles.slice(0, 1)];

  return (
    <div className="mt-10 md:mt-16">
      <CoverStrip tiles={tiles} />
      <CoverStrip tiles={offset} reverse className="mt-4 md:mt-6" />
    </div>
  );
}

/** Landing "Selected Work": heading + aside, the project grid, then the strip.
 *
 * Projects starred in the admin ("Show on landing page") take priority; with
 * none starred the grid falls back to the newest published projects so the
 * section is never empty while the site is being set up.
 */
export async function SelectedWork() {
  const [starred, managedImages] = await Promise.all([
    getFeaturedProjects(WORK_COUNT),
    listLandingImages(),
  ]);
  const { items } =
    starred.length > 0
      ? { items: starred }
      : await getProjects({ pageSize: WORK_COUNT });

  return (
    <section id="work" className="mt-section mb-section scroll-mt-24">
      <Container>
        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <div>
            <Eyebrow>{site.workEyebrow}</Eyebrow>
            <h2 className="mt-4 max-w-[520px] font-serif text-[clamp(1.6rem,3.2vw,2.3rem)] leading-[1.15] text-fg">
              {site.workSubtitle}
            </h2>
          </div>
          <p className="text-sm leading-7 text-muted md:max-w-[380px] md:justify-self-end md:pt-2 md:text-right">
            {site.workSubtitleAside}
          </p>
        </div>

        {items.length > 0 ? (
          <>
            <div className="mt-stack grid gap-card sm:grid-cols-2 lg:grid-cols-3">
              {items.map((project, index) => (
                <Reveal key={project.id} delay={(index % 3) * 70} className="h-full">
                  <WorkCard project={project} />
                </Reveal>
              ))}
            </div>

            <CoverMarquee projects={items} managed={managedImages} />

            <div className="mt-8 flex justify-center">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent-text"
              >
                View all projects
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </>
        ) : (
          <EmptyState
            className="mt-stack"
            title="Selected work coming soon"
            description="Published projects will appear here. In the meantime you can browse the full archive."
            action={
              <ButtonLink href="/projects" variant="secondary">
                Browse projects
              </ButtonLink>
            }
          />
        )}
      </Container>
    </section>
  );
}
