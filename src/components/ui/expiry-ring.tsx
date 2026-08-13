"use client";

import { cn, getFreshnessColor } from "@/lib/utils";

interface ExpiryRingProps {
  daysLeft: number;
  totalDays?: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  showLabel?: boolean;
}

export function ExpiryRing({
  daysLeft,
  totalDays = 14,
  size = 64,
  strokeWidth = 4,
  className,
  showLabel = true,
}: ExpiryRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(1, daysLeft / totalDays));
  const offset = circumference * (1 - progress);
  const color = getFreshnessColor(daysLeft);

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      role="img"
      aria-label={`${daysLeft} days until expiry`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-charcoal/8 dark:text-white/10"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-out-expo"
          style={{ willChange: "stroke-dashoffset" }}
        />
      </svg>
      {showLabel && (
        <span className="absolute font-body text-xs font-semibold text-charcoal dark:text-cream">
          {daysLeft <= 0 ? "!" : `${daysLeft}d`}
        </span>
      )}
    </div>
  );
}
