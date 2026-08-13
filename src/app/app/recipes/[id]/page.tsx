"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Clock, Users, ChefHat, Play, Pause, ChevronRight } from "lucide-react";
import { AppHeader } from "@/components/app/sidebar";
import { Card, Badge, Button } from "@/components/ui";
import { mockRecipes } from "@/data/mock-data";

export default function RecipeDetailPage({ params }: { params: { id: string } }) {
  const recipe = mockRecipes.find((r) => r.id === params.id);
  const [cookingMode, setCookingMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  if (!recipe) notFound();

  return (
    <>
      <AppHeader title={cookingMode ? "Cooking Mode" : recipe.title} />
      <main className="max-w-4xl mx-auto">
        {!cookingMode ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="relative aspect-[16/9] sm:aspect-[21/9]">
              <Image src={recipe.image} alt={recipe.title} fill className="object-cover" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
              <Link
                href="/app/recipes"
                className="absolute top-4 left-4 p-2 rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
              </Link>
              <div className="absolute bottom-0 p-6 sm:p-8 text-white">
                <h1 className="font-display text-display-sm mb-3">{recipe.title}</h1>
                <p className="text-white/80 mb-4 max-w-xl">{recipe.description}</p>
                <div className="flex flex-wrap gap-3">
                  <Badge className="bg-white/20 text-white border-0">
                    <Clock className="h-3 w-3 mr-1" />
                    {recipe.prepTime + recipe.cookTime} min
                  </Badge>
                  <Badge className="bg-white/20 text-white border-0">
                    <Users className="h-3 w-3 mr-1" />
                    {recipe.servings} servings
                  </Badge>
                  <Badge className="bg-white/20 text-white border-0">
                    {recipe.calories} cal
                  </Badge>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 lg:p-8 space-y-8">
              {/* Nutrition */}
              <Card variant="filled">
                <h2 className="font-display text-lg font-semibold mb-4">Nutrition per serving</h2>
                <div className="grid grid-cols-4 gap-4 text-center">
                  {[
                    { label: "Calories", value: recipe.calories },
                    { label: "Protein", value: `${recipe.protein}g` },
                    { label: "Carbs", value: `${recipe.carbs}g` },
                    { label: "Fat", value: `${recipe.fat}g` },
                  ].map((n) => (
                    <div key={n.label}>
                      <p className="font-display text-2xl font-semibold">{n.value}</p>
                      <p className="text-xs text-charcoal-muted">{n.label}</p>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Ingredients */}
              <div>
                <h2 className="font-display text-lg font-semibold mb-4">Ingredients</h2>
                <ul className="space-y-2">
                  {recipe.ingredients.map((ing, i) => (
                    <motion.li
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-charcoal-light border border-charcoal/8"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <span className="w-2 h-2 rounded-full bg-terracotta shrink-0" />
                      {ing}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Steps preview */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-lg font-semibold">Instructions</h2>
                  <Button onClick={() => setCookingMode(true)}>
                    <ChefHat className="h-4 w-4" />
                    Start Cooking
                  </Button>
                </div>
                <ol className="space-y-4">
                  {recipe.steps.map((step, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center font-display font-semibold text-sm">
                        {i + 1}
                      </span>
                      <p className="font-body pt-1">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.div>
        ) : (
          <CookingMode
            recipe={recipe}
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            timerRunning={timerRunning}
            setTimerRunning={setTimerRunning}
            onExit={() => {
              setCookingMode(false);
              setCurrentStep(0);
            }}
          />
        )}
      </main>
    </>
  );
}

function CookingMode({
  recipe,
  currentStep,
  setCurrentStep,
  timerRunning,
  setTimerRunning,
  onExit,
}: {
  recipe: (typeof mockRecipes)[0];
  currentStep: number;
  setCurrentStep: (s: number) => void;
  timerRunning: boolean;
  setTimerRunning: (r: boolean) => void;
  onExit: () => void;
}) {
  const step = recipe.steps[currentStep];
  const isLast = currentStep === recipe.steps.length - 1;

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col bg-charcoal text-cream">
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <button onClick={onExit} className="text-cream/60 hover:text-cream text-sm">
          Exit cooking mode
        </button>
        <span className="text-sm text-cream/60">
          Step {currentStep + 1} of {recipe.steps.length}
        </span>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-lg"
          >
            <div className="w-16 h-16 rounded-full bg-terracotta/20 flex items-center justify-center mx-auto mb-8">
              <span className="font-display text-2xl font-bold text-terracotta">
                {currentStep + 1}
              </span>
            </div>
            <p className="font-display text-2xl sm:text-3xl leading-relaxed mb-8">
              {step}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Progress bar */}
        <div className="w-full max-w-md h-1 bg-white/10 rounded-full mb-8 overflow-hidden">
          <motion.div
            className="h-full bg-terracotta rounded-full"
            animate={{ width: `${((currentStep + 1) / recipe.steps.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={() => setTimerRunning(!timerRunning)}
            className="border-white/20 text-cream hover:bg-white/10"
          >
            {timerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            Timer
          </Button>
          {!isLast ? (
            <Button onClick={() => setCurrentStep(currentStep + 1)} size="lg">
              Next Step
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={onExit} size="lg" variant="olive">
              Done! 🎉
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
