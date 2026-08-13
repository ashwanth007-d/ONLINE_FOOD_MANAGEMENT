"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from "lucide-react";
import { create } from "zustand";
import { cn } from "@/lib/utils";
import { spring } from "@/lib/utils";

type ToastType = "success" | "error" | "info" | "warning";

interface Toast {
  id: string;
  title: string;
  description?: string;
  type: ToastType;
  duration?: number;
}

interface ToastStore {
  toasts: Toast[];
  add: (toast: Omit<Toast, "id">) => void;
  remove: (id: string) => void;
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  add: (toast) =>
    set((state) => ({
      toasts: [
        ...state.toasts,
        { ...toast, id: Math.random().toString(36).slice(2) },
      ],
    })),
  remove: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));

export function toast(options: Omit<Toast, "id">) {
  useToastStore.getState().add(options);
}

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle,
};

const colors = {
  success: "text-olive",
  error: "text-terracotta",
  info: "text-charcoal dark:text-cream",
  warning: "text-amber",
};

function ToastItem({ toast: t }: { toast: Toast }) {
  const remove = useToastStore((s) => s.remove);
  const duration = t.duration ?? 4000;
  const Icon = icons[t.type];

  useEffect(() => {
    const timer = setTimeout(() => remove(t.id), duration);
    return () => clearTimeout(timer);
  }, [t.id, duration, remove]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 80, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 80, scale: 0.95 }}
      transition={spring.bouncy}
      className={cn(
        "relative w-80 rounded-xl bg-white dark:bg-charcoal-light",
        "border border-charcoal/8 dark:border-white/10 shadow-lg overflow-hidden"
      )}
      role="alert"
    >
      <div className="flex items-start gap-3 p-4">
        <Icon className={cn("h-5 w-5 mt-0.5 shrink-0", colors[t.type])} />
        <div className="flex-1 min-w-0">
          <p className="font-body font-medium text-sm text-charcoal dark:text-cream">
            {t.title}
          </p>
          {t.description && (
            <p className="mt-0.5 text-xs text-charcoal-muted dark:text-cream/60">
              {t.description}
            </p>
          )}
        </div>
        <button
          onClick={() => remove(t.id)}
          className="shrink-0 p-1 rounded-lg hover:bg-charcoal/5 dark:hover:bg-white/5 transition-colors"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4 text-charcoal-muted" />
        </button>
      </div>
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-terracotta"
        initial={{ width: "100%" }}
        animate={{ width: "0%" }}
        transition={{ duration: duration / 1000, ease: "linear" }}
      />
    </motion.div>
  );
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const toasts = useToastStore((s) => s.toasts);

  return (
    <>
      {children}
      <div
        className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none"
        aria-live="polite"
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((t) => (
            <div key={t.id} className="pointer-events-auto">
              <ToastItem toast={t} />
            </div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
