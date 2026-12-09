import { BrandMark } from "./brand-mark";

export function SiteFooter() {
  return (
    <footer className="bg-forest text-on-forest">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm sm:px-6">
        <span className="flex items-center gap-2.5 font-display text-lg font-bold">
          <BrandMark className="size-7 [&_path:first-of-type]:fill-sage" />
          Country Explorer
        </span>
        <p className="text-on-forest/90">
          Country data from{" "}
          <a
            href="https://restcountries.com"
            className="underline decoration-on-forest/40 underline-offset-4 hover:decoration-on-forest"
            target="_blank"
            rel="noreferrer"
          >
            REST Countries
          </a>
          . Favorites are saved in this browser only.
        </p>
      </div>
    </footer>
  );
}
