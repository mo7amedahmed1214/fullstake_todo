"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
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
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h2 className="text-3xl font-bold text-red-600">Something went wrong!</h2>

      <p className="max-w-md text-muted-foreground">
        An unexpected error occurred. Please try again.
      </p>

      <Button onClick={() => reset()}>Try Again</Button>
    </div>
  );
}
