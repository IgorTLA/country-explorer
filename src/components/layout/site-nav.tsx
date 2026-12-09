"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { useFavoriteCodes } from "@/features/favorites/hooks/use-favorites";
import { cn } from "@/lib/utils";

const links = [
  { href: "/countries", label: "Countries" },
  { href: "/favorites", label: "Favorites" },
] as const;

export function SiteNav() {
  const pathname = usePathname();
  const favoriteCount = useFavoriteCodes().length;

  return (
    <nav aria-label="Main">
      <ul className="flex items-center gap-1">
        {links.map(({ href, label }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium text-ink-muted transition-colors hover:text-ink",
                  active && "bg-sage-soft font-semibold text-ink",
                )}
              >
                {label}
                {href === "/favorites" && favoriteCount > 0 ? (
                  <Badge aria-label={`${favoriteCount} saved`}>{favoriteCount}</Badge>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
