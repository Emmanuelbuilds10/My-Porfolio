import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { PostCard } from "@/components/content/PostCard";
import { getLatestPosts } from "@/lib/queries";
import { site } from "@/lib/site";

/** Number of recent posts shown on the landing page. */
const LATEST_COUNT = 3;

/**
 * Landing "From the blog" section. Links visitors and crawlers from the
 * homepage to the newest posts; renders nothing while no posts are published.
 */
export async function LatestWriting() {
  const posts = await getLatestPosts(LATEST_COUNT);
  if (posts.length === 0) return null;

  return (
    <section id="writing" className="mt-section scroll-mt-24">
      <Container>
        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <div>
            <Eyebrow>From the blog</Eyebrow>
            <h2 className="mt-4 max-w-[520px] font-serif text-[clamp(1.6rem,3.2vw,2.3rem)] leading-[1.15] text-fg">
              {site.writingHeroSubtitle}
            </h2>
          </div>
          <p className="text-sm leading-7 text-muted md:max-w-[380px] md:justify-self-end md:pt-2 md:text-right">
            Short notes on design, development and the craft of building for the web.
          </p>
        </div>

        <div className="mt-stack grid gap-card sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.id} delay={(index % 3) * 70} className="h-full">
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/writing"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent-text"
          >
            Read all posts
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
