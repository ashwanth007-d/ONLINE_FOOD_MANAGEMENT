"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Users, Search } from "lucide-react";
import { AppHeader } from "@/components/app/sidebar";
import { Card, Badge, Input } from "@/components/ui";
import { mockRecipes } from "@/data/mock-data";
import { cn } from "@/lib/utils";

const allTags = ["All", "Quick", "High Protein", "Breakfast", "Vegetarian", "Uses Inventory", "Meal Prep"];

export default function RecipesPage() {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("All");

  const filtered = mockRecipes.filter((recipe) => {
    const matchesSearch =
      !search ||
      recipe.title.toLowerCase().includes(search.toLowerCase()) ||
      recipe.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchesTag =
      activeTag === "All" || recipe.tags.includes(activeTag);
    return matchesSearch && matchesTag;
  });

  return (
    <>
      <AppHeader title="Recipe Discovery" />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal-muted z-10" />
          <Input
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-11"
          />
        </div>

        {/* Filter chips with spring animation */}
        <div className="flex flex-wrap gap-2 mb-8">
          {allTags.map((tag) => (
            <motion.button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-body",
                activeTag === tag
                  ? "bg-terracotta text-white"
                  : "bg-charcoal/5 dark:bg-white/5 hover:bg-charcoal/10"
              )}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              layout
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              {tag}
            </motion.button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((recipe, i) => (
              <motion.div
                key={recipe.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
                className="break-inside-avoid"
              >
                <Link href={`/app/recipes/${recipe.id}`}>
                  <Card variant="elevated" padding="none" className="overflow-hidden group">
                    <div
                      className={`relative overflow-hidden ${
                        i % 3 === 0 ? "aspect-[4/5]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"
                      }`}
                    >
                      <Image
                        src={recipe.image}
                        alt={recipe.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                      <div className="absolute bottom-0 p-4 text-white">
                        <h3 className="font-display text-lg font-semibold mb-1">
                          {recipe.title}
                        </h3>
                        <div className="flex items-center gap-3 text-xs text-white/80">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {recipe.prepTime + recipe.cookTime}m
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {recipe.servings}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex flex-wrap gap-1.5">
                        {recipe.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="outline" size="sm">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>
    </>
  );
}
