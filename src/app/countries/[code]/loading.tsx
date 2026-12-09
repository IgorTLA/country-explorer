import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div aria-busy>
      <span className="sr-only">Loading country…</span>
      <Skeleton className="mb-6 h-5 w-28" />
      <div className="grid items-center gap-8 rounded-panel bg-hero p-6 sm:p-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <Skeleton className="aspect-[3/2] rounded-card" />
        <div className="space-y-4">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-14 w-3/4" />
          <Skeleton className="h-4 w-full rounded-full" />
          <Skeleton className="h-12 w-52 rounded-full" />
        </div>
      </div>
    </div>
  );
}
