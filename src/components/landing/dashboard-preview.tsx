"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExpiryRing } from "@/components/ui";
import { CountUp, ScrollReveal } from "@/components/motion/scroll-reveal";
import { getFreshnessColor, daysUntil } from "@/lib/utils";
import { mockInventory, mockDashboardStats } from "@/data/mock-data";

function AnimatedBar({ value, max, color, delay }: { value: number; max: number; color: string; delay: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="h-2 bg-charcoal/8 rounded-full overflow-hidden">
      <motion.div
        className="h-full rounded-full"
        style={{ backgroundColor: color }}
        initial={{ width: 0 }}
        animate={isInView ? { width: `${(value / max) * 100}%` } : { width: 0 }}
        transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

export function DashboardPreview() {
  const expiringItems = mockInventory
    .filter((item) => daysUntil(item.expiryDate) <= 3)
    .slice(0, 4);

  return (
    <section id="preview" className="py-24 bg-charcoal text-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="font-body text-terracotta-light text-sm font-medium uppercase tracking-wider mb-3">
            Live Preview
          </p>
          <h2 className="font-display text-display-sm text-cream mb-4">
            Your kitchen dashboard, alive
          </h2>
          <p className="font-body text-cream/60 max-w-xl mx-auto">
            Watch freshness meters pulse, expiry rings count down, and smart
            suggestions update in real time.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="scale" delay={0.2}>
          <div className="relative rounded-2xl bg-charcoal-light border border-white/10 shadow-xl overflow-hidden">
            {/* Mock browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-charcoal">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-terracotta/60" />
                <div className="w-3 h-3 rounded-full bg-amber/60" />
                <div className="w-3 h-3 rounded-full bg-olive/60" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-white/5 rounded-lg px-4 py-1.5 text-xs text-cream/40 text-center max-w-md mx-auto">
                  app.freshflow.io/dashboard
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Stats */}
              <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "Items Tracked", value: mockDashboardStats.totalItems, suffix: "" },
                  { label: "Expiring Soon", value: mockDashboardStats.expiringSoon, suffix: "" },
                  { label: "Waste Saved", value: mockDashboardStats.wasteSaved, suffix: " lbs", decimals: 1 },
                  { label: "Freshness Score", value: mockDashboardStats.freshnessScore, suffix: "%" },
                ].map((stat, i) => (
                  <div
                    key={stat.label}
                    className="bg-white/5 rounded-xl p-4 border border-white/5"
                  >
                    <p className="text-xs text-cream/50 mb-1">{stat.label}</p>
                    <p className="font-display text-2xl font-semibold">
                      <CountUp
                        end={stat.value}
                        suffix={stat.suffix}
                        decimals={stat.decimals ?? 0}
                      />
                    </p>
                  </div>
                ))}
              </div>

              {/* Freshness score ring */}
              <div className="bg-white/5 rounded-xl p-6 border border-white/5 flex flex-col items-center justify-center">
                <ExpiryRing
                  daysLeft={mockDashboardStats.freshnessScore / 5}
                  totalDays={20}
                  size={100}
                  strokeWidth={6}
                />
                <p className="mt-4 font-display text-lg">Kitchen Freshness</p>
                <p className="text-sm text-cream/50">Looking good!</p>
              </div>

              {/* Expiry alerts */}
              <div className="lg:col-span-2 bg-white/5 rounded-xl p-6 border border-white/5">
                <h3 className="font-display text-lg mb-4">Expiry Alerts</h3>
                <div className="space-y-3">
                  {expiringItems.map((item, i) => {
                    const days = daysUntil(item.expiryDate);
                    return (
                      <div key={item.id} className="flex items-center gap-4">
                        <ExpiryRing daysLeft={Math.max(days, 0)} size={40} strokeWidth={3} />
                        <div className="flex-1 min-w-0">
                          <p className="font-body text-sm font-medium truncate">{item.name}</p>
                          <AnimatedBar
                            value={Math.max(days, 0)}
                            max={7}
                            color={getFreshnessColor(days)}
                            delay={0.3 + i * 0.15}
                          />
                        </div>
                        <span
                          className="text-xs font-medium"
                          style={{ color: getFreshnessColor(days) }}
                        >
                          {days <= 0 ? "Expired" : `${days}d left`}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tonight's suggestion */}
              <div className="bg-gradient-to-br from-terracotta/20 to-olive/20 rounded-xl p-6 border border-white/10">
                <p className="text-xs text-cream/60 uppercase tracking-wider mb-2">
                  Cook Tonight
                </p>
                <h3 className="font-display text-xl mb-2">Pan-Seared Salmon</h3>
                <p className="text-sm text-cream/60 mb-4">
                  Uses salmon & spinach from your fridge
                </p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 rounded-full bg-white/10 text-xs">25 min</span>
                  <span className="px-2 py-1 rounded-full bg-white/10 text-xs">420 cal</span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
