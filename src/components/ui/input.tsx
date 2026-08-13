"use client";

import { forwardRef, useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, type = "text", ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const [focused, setFocused] = useState(false);
    const hasValue = props.value !== undefined && props.value !== "";

    return (
      <div className="relative w-full">
        <div className="relative">
          {label && (
            <motion.label
              htmlFor={inputId}
              className={cn(
                "absolute left-4 pointer-events-none font-body text-charcoal-muted dark:text-cream/50",
                "transition-all duration-200 origin-left",
                focused || hasValue || props.placeholder
                  ? "top-2 text-xs scale-90"
                  : "top-1/2 -translate-y-1/2 text-sm"
              )}
              animate={{
                color: error
                  ? "#C4714A"
                  : focused
                    ? "#C4714A"
                    : undefined,
              }}
            >
              {label}
            </motion.label>
          )}
          <input
            ref={ref}
            id={inputId}
            type={type}
            className={cn(
              "w-full h-14 px-4 rounded-xl font-body text-charcoal dark:text-cream",
              "bg-white dark:bg-charcoal-light border-2 transition-all duration-200",
              "focus:outline-none",
              label ? "pt-5 pb-2" : "py-3",
              error
                ? "border-terracotta focus:border-terracotta"
                : "border-charcoal/10 dark:border-white/10 focus:border-terracotta",
              className
            )}
            onFocus={(e) => {
              setFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              props.onBlur?.(e);
            }}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : undefined}
            {...props}
          />
          <AnimatePresence>
            {focused && !error && (
              <motion.div
                className="absolute inset-0 rounded-xl pointer-events-none ring-2 ring-terracotta/20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            )}
          </AnimatePresence>
        </div>
        <AnimatePresence>
          {error && (
            <motion.p
              id={`${inputId}-error`}
              className="mt-1.5 text-xs text-terracotta"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              role="alert"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
        {hint && !error && (
          <p className="mt-1.5 text-xs text-charcoal-muted dark:text-cream/40">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
