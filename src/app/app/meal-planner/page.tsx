"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Plus, X } from "lucide-react";
import { AppHeader } from "@/components/app/sidebar";
import { Card, Badge, Button } from "@/components/ui";
import { useAppStore } from "@/store/app-store";
import { mockRecipes } from "@/data/mock-data";
import type { MealPlanEntry } from "@/types";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const mealTypes = ["breakfast", "lunch", "dinner"] as const;

export default function MealPlannerPage() {
  const { mealPlan, addMealPlanEntry, removeMealPlanEntry } = useAppStore();
  const [draggedRecipe, setDraggedRecipe] = useState<string | null>(null);
  const [hoveredCell, setHoveredCell] = useState<string | null>(null);
  const [flippedCard, setFlippedCard] = useState<string | null>(null);

  const getEntry = (day: string, mealType: string) =>
    mealPlan.find((e) => e.day === day && e.mealType === mealType);

  const handleDrop = (day: string, mealType: typeof mealTypes[number]) => {
    if (!draggedRecipe) return;
    const existing = getEntry(day, mealType);
    if (existing) removeMealPlanEntry(existing.id);

    const entry: MealPlanEntry = {
      id: `mp-${Date.now()}`,
      day,
      mealType,
      recipeId: draggedRecipe,
    };
    addMealPlanEntry(entry);
    setDraggedRecipe(null);
    setHoveredCell(null);
  };

  return (
    <>
      <AppHeader title="Meal Planner" />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Recipe palette */}
        <div className="mb-8">
          <h2 className="font-display text-lg font-semibold mb-4">
            Drag recipes to your calendar
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {mockRecipes.map((recipe) => (
              <motion.div
                key={recipe.id}
                draggable
                onDragStart={() => setDraggedRecipe(recipe.id)}
                onDragEnd={() => setDraggedRecipe(null)}
                className="flex-shrink-0 w-48 cursor-grab active:cursor-grabbing"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                onMouseEnter={() => setFlippedCard(recipe.id)}
                onMouseLeave={() => setFlippedCard(null)}
                style={{ perspective: 1000 }}
              >
                <motion.div
                  className="relative w-full h-56"
                  animate={{ rotateY: flippedCard === recipe.id ? 180 : 0 }}
                  transition={{ duration: 0.5 }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Front */}
                  <Card
                    variant="elevated"
                    padding="none"
                    hover={false}
                    className="absolute inset-0 backface-hidden overflow-hidden"
                  >
                    <div className="relative h-28">
                      <Image src={recipe.image} alt={recipe.title} fill className="object-cover" />
                    </div>
                    <div className="p-3">
                      <p className="font-body text-sm font-medium truncate">{recipe.title}</p>
                      <p className="text-xs text-charcoal-muted mt-1">
                        {recipe.prepTime + recipe.cookTime} min
                      </p>
                    </div>
                  </Card>
                  {/* Back - nutrition */}
                  <Card
                    variant="filled"
                    hover={false}
                    className="absolute inset-0 backface-hidden overflow-hidden"
                    style={{ transform: "rotateY(180deg)" }}
                  >
                    <div className="p-4 h-full flex flex-col justify-center">
                      <p className="font-display text-sm font-semibold mb-3">Nutrition</p>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div><span className="text-charcoal-muted">Cal</span> {recipe.calories}</div>
                        <div><span className="text-charcoal-muted">Protein</span> {recipe.protein}g</div>
                        <div><span className="text-charcoal-muted">Carbs</span> {recipe.carbs}g</div>
                        <div><span className="text-charcoal-muted">Fat</span> {recipe.fat}g</div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Weekly calendar */}
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-8 gap-2 mb-2">
              <div />
              {days.map((day) => (
                <div key={day} className="text-center font-body text-sm font-medium py-2">
                  {day.slice(0, 3)}
                </div>
              ))}
            </div>

            {mealTypes.map((mealType) => (
              <div key={mealType} className="grid grid-cols-8 gap-2 mb-2">
                <div className="flex items-center font-body text-xs text-charcoal-muted capitalize py-4 pr-2">
                  {mealType}
                </div>
                {days.map((day) => {
                  const entry = getEntry(day, mealType);
                  const recipe = entry
                    ? mockRecipes.find((r) => r.id === entry.recipeId)
                    : null;
                  const cellId = `${day}-${mealType}`;
                  const isHovered = hoveredCell === cellId;

                  return (
                    <motion.div
                      key={cellId}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setHoveredCell(cellId);
                      }}
                      onDragLeave={() => setHoveredCell(null)}
                      onDrop={() => handleDrop(day, mealType)}
                      className={`min-h-[80px] rounded-xl border-2 border-dashed transition-colors p-2 ${
                        isHovered
                          ? "border-terracotta bg-terracotta/5"
                          : "border-charcoal/10 dark:border-white/10"
                      }`}
                      animate={isHovered ? { scale: 1.02 } : { scale: 1 }}
                    >
                      {recipe ? (
                        <div className="relative group h-full">
                          <div className="relative h-12 rounded-lg overflow-hidden mb-1">
                            <Image
                              src={recipe.image}
                              alt={recipe.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <p className="text-xs font-medium truncate">{recipe.title}</p>
                          <button
                            onClick={() => entry && removeMealPlanEntry(entry.id)}
                            className="absolute -top-1 -right-1 p-0.5 rounded-full bg-terracotta text-white opacity-0 group-hover:opacity-100 transition-opacity"
                            aria-label="Remove meal"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ) : (
                        <div className="h-full flex items-center justify-center">
                          <Plus className="h-4 w-4 text-charcoal/20" />
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </main>

      <style jsx global>{`
        .backface-hidden {
          backface-visibility: hidden;
        }
      `}</style>
    </>
  );
}
