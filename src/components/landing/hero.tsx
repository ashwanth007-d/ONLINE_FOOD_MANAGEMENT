"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui";
import { staggerContainer, fadeUp } from "@/lib/utils";

const floatingFoods = [
  { emoji: "🥑", x: "10%", y: "20%", delay: 0, duration: 5 },
  { emoji: "🍅", x: "85%", y: "15%", delay: 0.5, duration: 6 },
  { emoji: "🥬", x: "75%", y: "70%", delay: 1, duration: 5.5 },
  { emoji: "🐟", x: "15%", y: "75%", delay: 1.5, duration: 6.5 },
  { emoji: "🍋", x: "50%", y: "10%", delay: 0.8, duration: 5 },
  { emoji: "🥚", x: "90%", y: "50%", delay: 1.2, duration: 6 },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream to-terracotta/10 dark:from-charcoal dark:via-charcoal dark:to-terracotta/5" />

      {/* Floating food icons */}
      {floatingFoods.map((food, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl sm:text-5xl select-none pointer-events-none opacity-60"
          style={{ left: food.x, top: food.y }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: food.duration,
            repeat: Infinity,
            delay: food.delay,
            ease: "easeInOut",
          }}
        >
          {food.emoji}
        </motion.div>
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          variants={staggerContainer(0.12)}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-terracotta/10 border border-terracotta/20 mb-8">
            <Sparkles className="h-4 w-4 text-terracotta" />
            <span className="font-body text-sm text-terracotta font-medium">
              Your kitchen, predicted
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-display text-display-sm sm:text-display-md lg:text-display-lg text-charcoal dark:text-cream text-balance mb-6"
          >
            Know what&apos;s fresh.{" "}
            <span className="text-terracotta italic">Cook what&apos;s on hand.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="font-body text-lg sm:text-xl text-charcoal-muted dark:text-cream/60 max-w-2xl mx-auto mb-10 text-balance"
          >
            FreshFlow predicts expiry, auto-generates grocery lists, and suggests
            recipes from your inventory — so nothing goes to waste.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/app/dashboard">
              <Button size="lg" magnetic className="group">
                Start Free Trial
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <a href="#preview">
              <Button variant="outline" size="lg">
                See It In Action
              </Button>
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-12 flex items-center justify-center gap-8 text-sm text-charcoal-muted dark:text-cream/50"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-terracotta/20 border-2 border-cream dark:border-charcoal"
                  />
                ))}
              </div>
              <span>12k+ households</span>
            </div>
            <span className="hidden sm:inline">•</span>
            <span>4.9★ average rating</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
