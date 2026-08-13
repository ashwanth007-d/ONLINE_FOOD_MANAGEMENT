"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Package,
  CalendarDays,
  ShoppingCart,
  ChefHat,
  BarChart3,
  Bell,
} from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

const features = [
  {
    icon: Package,
    title: "Smart Inventory",
    description:
      "Track every item with barcode scanning, expiry countdowns, and low-stock alerts that actually work.",
    color: "terracotta",
  },
  {
    icon: CalendarDays,
    title: "Meal Planner",
    description:
      "Drag recipes onto your weekly calendar. Nutrition info flips on hover. Groceries auto-generate.",
    color: "olive",
  },
  {
    icon: ShoppingCart,
    title: "Grocery Lists",
    description:
      "Auto-built from your meal plan and inventory gaps. Satisfying check animations included.",
    color: "amber",
  },
  {
    icon: ChefHat,
    title: "Recipe Discovery",
    description:
      "Find recipes based on what's in your fridge. Step-by-step cooking mode with timers.",
    color: "terracotta",
  },
  {
    icon: BarChart3,
    title: "Waste Analytics",
    description:
      "See your waste reduction progress. Spending trends. Category breakdowns that tell a story.",
    color: "olive",
  },
  {
    icon: Bell,
    title: "Expiry Alerts",
    description:
      "Color-coded countdown rings shift from green to amber to red. Never miss a use-by date again.",
    color: "amber",
  },
];

const colorMap: Record<string, string> = {
  terracotta: "bg-terracotta/10 text-terracotta border-terracotta/20",
  olive: "bg-olive/10 text-olive border-olive/20",
  amber: "bg-amber/15 text-amber border-amber/30",
};

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientY - rect.top - rect.height / 2) / 20;
    const y = -(e.clientX - rect.left - rect.width / 2) / 20;
    setRotate({ x, y });
  };

  const handleMouseLeave = () => setRotate({ x: 0, y: 0 });

  const Icon = feature.icon;

  return (
    <ScrollReveal delay={index * 0.1}>
      <motion.div
        ref={ref}
        className="group relative rounded-2xl bg-white dark:bg-charcoal-light border border-charcoal/8 dark:border-white/10 p-8 h-full"
        style={{ transformStyle: "preserve-3d", perspective: 1000 }}
        animate={{ rotateX: rotate.x, rotateY: rotate.y }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ y: -4 }}
      >
        <div
          className={`inline-flex p-3 rounded-xl border mb-5 ${colorMap[feature.color]}`}
        >
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="font-display text-xl font-semibold text-charcoal dark:text-cream mb-3">
          {feature.title}
        </h3>
        <p className="font-body text-charcoal-muted dark:text-cream/60 leading-relaxed">
          {feature.description}
        </p>
      </motion.div>
    </ScrollReveal>
  );
}

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-cream dark:bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="font-body text-terracotta text-sm font-medium uppercase tracking-wider mb-3">
            Features
          </p>
          <h2 className="font-display text-display-sm text-charcoal dark:text-cream mb-4">
            Everything your kitchen needs
          </h2>
          <p className="font-body text-charcoal-muted dark:text-cream/60 max-w-xl mx-auto">
            From inventory tracking to waste analytics — one beautiful platform
            that makes food management feel effortless.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
