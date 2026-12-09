export function SiteFooter() {
  return (
    <footer className="border-t border-contour">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-ink-muted sm:px-6">
        Country data from{" "}
        <a
          href="https://restcountries.com"
          className="underline decoration-contour-strong underline-offset-4 hover:text-ink"
          target="_blank"
          rel="noreferrer"
        >
          REST Countries
        </a>
        . Favorites are saved in this browser only.
      </div>
    </footer>
  );
}
