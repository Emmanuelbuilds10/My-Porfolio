import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

/** Instant loading UI for /contact. */
export default function ContactLoading() {
  return (
    <>
      <Skeleton className="h-[300px] w-full rounded-none md:h-[400px]" />
      <Container className="mt-section pb-section">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <div>
            <Skeleton className="h-4 w-24" />
            <Skeleton className="mt-4 h-10 w-full max-w-[360px]" />
            <Skeleton className="mt-5 h-4 w-full" />
            <div className="mt-8 grid gap-4">
              {Array.from({ length: 3 }, (_, index) => (
                <Skeleton key={index} className="h-20 rounded-card" />
              ))}
            </div>
          </div>
          <Skeleton className="h-[560px] rounded-card" />
        </div>
      </Container>
    </>
  );
}
