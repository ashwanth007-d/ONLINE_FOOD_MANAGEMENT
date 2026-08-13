import { cn } from "@/lib/utils";

const variants = {
  default: "bg-charcoal/8 text-charcoal dark:bg-white/10 dark:text-cream",
  terracotta: "bg-terracotta/10 text-terracotta dark:bg-terracotta/20",
  olive: "bg-olive/10 text-olive dark:bg-olive/20",
  amber: "bg-amber/15 text-amber dark:bg-amber/20",
  danger: "bg-terracotta/10 text-terracotta",
  outline: "border border-charcoal/15 text-charcoal dark:border-white/15 dark:text-cream bg-transparent",
};

const sizes = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-2.5 py-1 text-xs",
  lg: "px-3 py-1.5 text-sm",
};

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

export function Badge({
  className,
  variant = "default",
  size = "md",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-body font-medium rounded-full",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
