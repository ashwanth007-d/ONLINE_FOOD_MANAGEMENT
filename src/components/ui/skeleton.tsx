"use client";

import { cn } from "@/lib/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "circular" | "rectangular";
}

export function Skeleton({
  className,
  variant = "rectangular",
  ...props
}: SkeletonProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-charcoal/8 dark:bg-white/8",
        variant === "circular" && "rounded-full",
        variant === "text" && "rounded h-4 w-full",
        variant === "rectangular" && "rounded-xl",
        className
      )}
      aria-hidden="true"
      {...props}
    >
      <div
        className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/40 dark:via-white/10 to-transparent"
        style={{ backgroundSize: "200% 100%" }}
      />
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-xl border border-charcoal/8 p-6 space-y-4">
      <Skeleton className="h-6 w-1/3" variant="text" />
      <Skeleton className="h-4 w-2/3" variant="text" />
      <Skeleton className="h-32 w-full" />
    </div>
  );
}

export function SkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
