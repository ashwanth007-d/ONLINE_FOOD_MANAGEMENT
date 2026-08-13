"use client";

import { forwardRef } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

const variants = {
  default: "bg-white dark:bg-charcoal-light border border-charcoal/8 dark:border-white/10",
  elevated: "bg-white dark:bg-charcoal-light shadow-md hover:shadow-lg",
  glass: "bg-white/70 dark:bg-charcoal-light/70 backdrop-blur-xl border border-white/20",
  filled: "bg-cream dark:bg-charcoal border border-charcoal/5 dark:border-white/5",
};

export interface CardProps extends HTMLMotionProps<"div"> {
  variant?: keyof typeof variants;
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

const paddingMap = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = "default",
      hover = true,
      padding = "md",
      children,
      ...props
    },
    ref
  ) => (
    <motion.div
      ref={ref}
      className={cn(
        "rounded-xl overflow-hidden",
        variants[variant],
        paddingMap[padding],
        className
      )}
      whileHover={
        hover
          ? { y: -4, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }
          : undefined
      }
      {...props}
    >
      {children}
    </motion.div>
  )
);

Card.displayName = "Card";

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-col gap-1.5 mb-4", className)} {...props} />
  );
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "font-display text-xl font-semibold text-charcoal dark:text-cream",
        className
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm text-charcoal-muted dark:text-cream/60", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("", className)} {...props} />;
}
