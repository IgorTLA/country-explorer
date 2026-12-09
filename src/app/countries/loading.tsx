import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div aria-busy>
      <span className="sr-only">Loading countries…</span>
      <Skeleton className="h-80 rounded-panel sm:h-96" />
      <Skeleton className="relative mx-auto -mt-12 h-22 max-w-4xl rounded-panel" />
      <div className="mt-10 flex justify-center gap-6">
        {Array.from({ length: 7 }, (_, index) => (
          <Skeleton key={index} className="size-14 rounded-full" />
        ))}
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <Skeleton key={index} className="aspect-[4/5] rounded-card" />
        ))}
      </div>
    </div>
  );
}
