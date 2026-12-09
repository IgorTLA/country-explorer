import { Earth } from "lucide-react";
import Link from "next/link";
import { SiteNav } from "./site-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-contour bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/countries"
          className="flex items-center gap-2 rounded-md font-display text-lg font-semibold tracking-tight"
        >
          <Earth aria-hidden className="size-6 shrink-0 text-sea" />
          <span className="whitespace-nowrap max-[420px]:sr-only">Country Explorer</span>
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}
