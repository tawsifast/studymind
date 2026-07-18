"use client";

import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingStateProps {
  text?: string;
  className?: string;
  fullHeight?: boolean;
}

export function LoadingState({
  text = "Loading...",
  className,
  fullHeight = false,
}: LoadingStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 p-8 text-muted-foreground",
        fullHeight ? "min-h-[50vh]" : "min-h-[200px]",
        className
      )}
    >
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      {text && <p className="text-sm font-medium">{text}</p>}
    </div>
  );
}
