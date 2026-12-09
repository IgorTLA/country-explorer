import Link from "next/link";
import { BrandMark } from "./brand-mark";
import { SiteNav } from "./site-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/countries" className="flex items-center gap-2.5 rounded-md">
          <BrandMark />
          <span className="flex flex-col leading-tight max-[420px]:sr-only">
            <span className="font-display text-lg font-bold whitespace-nowrap sm:text-xl">
              Country Explorer
            </span>
            <span className="hidden text-[13px] text-ink-muted sm:block">
              Every country, one search away
            </span>
          </span>
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}
