import { Compass } from "lucide-react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function NotFound() {
  return (
    <EmptyState
      icon={<Compass />}
      title="This page isn't on the map"
      description="The address may be mistyped, or the country code doesn't exist. Country pages use three-letter codes, like /countries/BRA."
      action={
        <Link href="/countries" className={buttonClasses()}>
          Browse all countries
        </Link>
      }
    />
  );
}
