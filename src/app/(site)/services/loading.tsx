import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

/** Instant loading UI for /services. */
export default function ServicesLoading() {
  return (
    <>
      <Skeleton className="h-[300px] w-full rounded-none md:h-[400px]" />
      <Container className="mt-section">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="mt-4 h-9 w-full max-w-[520px]" />
        <div className="mt-stack flex flex-col gap-card">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="rounded-card border border-line bg-veil p-6 md:p-9">
              <div className="flex gap-4">
                <Skeleton className="size-12 shrink-0 rounded-card" />
                <div className="flex-1">
                  <Skeleton className="h-6 w-2/3" />
                  <Skeleton className="mt-3 h-4 w-full max-w-[480px]" />
                </div>
              </div>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
