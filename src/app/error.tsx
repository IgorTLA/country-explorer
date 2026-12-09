"use client";

import { RotateCcw } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <EmptyState
      role="alert"
      title="Country data couldn't be loaded"
      description="The REST Countries service didn't respond as expected. Wait a moment and try again."
      action={
        <Button onClick={reset}>
          <RotateCcw aria-hidden className="size-4" />
          Try again
        </Button>
      }
    />
  );
}
