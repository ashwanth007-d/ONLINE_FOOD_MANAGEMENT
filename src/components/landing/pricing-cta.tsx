"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

const plans = [
  {
    name: "Free",
    price: 0,
    description: "Perfect for getting started",
    features: ["Up to 25 inventory items", "Basic meal planner", "Expiry alerts", "Mobile app access"],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: 9,
    description: "For serious home cooks",
    features: [
      "Unlimited inventory",
      "Smart grocery lists",
      "Recipe discovery",
      "Waste analytics",
      "Family sharing (up to 4)",
      "Priority support",
    ],
    cta: "Start Pro Trial",
    highlighted: true,
  },
  {
    name: "Family",
    price: 15,
    description: "Feed the whole household",
    features: [
      "Everything in Pro",
      "Up to 8 family members",
      "Shared meal plans",
      "Multi-location inventory",
      "API access",
    ],
    cta: "Start Family Trial",
    highlighted: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-cream-dark dark:bg-charcoal-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="font-body text-terracotta text-sm font-medium uppercase tracking-wider mb-3">
            Pricing
          </p>
          <h2 className="font-display text-display-sm text-charcoal dark:text-cream mb-4">
            Simple, transparent pricing
          </h2>
          <p className="font-body text-charcoal-muted dark:text-cream/60">
            Start free. Upgrade when your kitchen demands it.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <ScrollReveal key={plan.name} delay={i * 0.1} direction="scale">
              <motion.div
                className={`rounded-2xl p-8 h-full flex flex-col ${
                  plan.highlighted
                    ? "bg-charcoal text-cream border-2 border-terracotta shadow-xl scale-105"
                    : "bg-white dark:bg-charcoal-light border border-charcoal/8 dark:border-white/10"
                }`}
                whileHover={{ y: -4 }}
              >
                <h3 className="font-display text-xl font-semibold mb-1">
                  {plan.name}
                </h3>
                <p
                  className={`text-sm mb-6 ${
                    plan.highlighted ? "text-cream/60" : "text-charcoal-muted dark:text-cream/50"
                  }`}
                >
                  {plan.description}
                </p>
                <div className="mb-6">
                  <span className="font-display text-4xl font-bold">
                    ${plan.price}
                  </span>
                  <span
                    className={`text-sm ${
                      plan.highlighted ? "text-cream/60" : "text-charcoal-muted"
                    }`}
                  >
                    /month
                  </span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <span className="text-olive mt-0.5">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/app/dashboard">
                  <Button
                    variant={plan.highlighted ? "primary" : "outline"}
                    className="w-full"
                    magnetic
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-terracotta to-terracotta-dark" />
      <div className="absolute inset-0 grain opacity-30" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <h2 className="font-display text-display-sm text-white mb-6">
            Ready to predict your kitchen?
          </h2>
          <p className="font-body text-white/80 text-lg mb-10 max-w-xl mx-auto">
            Join 12,000+ households saving money, reducing waste, and cooking
            smarter every day.
          </p>
          <Link href="/app/dashboard">
            <Button
              size="lg"
              className="bg-white text-terracotta hover:bg-cream shadow-xl"
              magnetic
            >
              Get Started Free
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
