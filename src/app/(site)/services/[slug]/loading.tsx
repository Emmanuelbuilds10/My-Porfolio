import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

/** Instant loading UI for a service detail page. */
export default function ServiceDetailLoading() {
  return (
    <Container className="pb-section">
      <div className="max-w-[760px] pt-12 md:pt-16">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="mt-8 size-12 rounded-card" />
        <Skeleton className="mt-5 h-4 w-20" />
        <Skeleton className="mt-4 h-10 w-full max-w-[560px]" />
        <Skeleton className="mt-5 h-5 w-full max-w-[520px]" />
        <div className="mt-8 flex gap-3">
          <Skeleton className="h-12 w-40 rounded-button" />
          <Skeleton className="h-12 w-44 rounded-button" />
        </div>
      </div>

      <div className="mt-12 grid gap-card md:grid-cols-2">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-52 rounded-card" />
        ))}
      </div>
    </Container>
  );
}
