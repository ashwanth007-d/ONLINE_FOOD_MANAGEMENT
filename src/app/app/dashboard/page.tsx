"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { AlertTriangle, TrendingUp, Package, DollarSign, ChefHat, ArrowRight } from "lucide-react";
import { AppHeader } from "@/components/app/sidebar";
import { Card, CardHeader, CardTitle, CardContent, Badge, ExpiryRing, Button } from "@/components/ui";
import { useAppStore } from "@/store/app-store";
import { mockDashboardStats, mockRecipes } from "@/data/mock-data";
import { daysUntil, getFreshnessColor, getFreshnessLabel, formatCurrency, staggerContainer, fadeUp } from "@/lib/utils";

export default function DashboardPage() {
  const inventory = useAppStore((s) => s.inventory);
  const expiringItems = inventory
    .filter((item) => daysUntil(item.expiryDate) <= 3)
    .sort((a, b) => daysUntil(a.expiryDate) - daysUntil(b.expiryDate));

  const lowStockItems = inventory.filter(
    (item) => item.quantity <= item.lowStockThreshold
  );

  const tonightRecipe = mockRecipes[0];
  const stats = mockDashboardStats;

  const statCards = [
    { label: "Total Items", value: stats.totalItems, icon: Package, color: "text-olive" },
    { label: "Expiring Soon", value: stats.expiringSoon, icon: AlertTriangle, color: "text-terracotta" },
    { label: "Money Saved", value: formatCurrency(stats.moneySaved), icon: DollarSign, color: "text-amber", isFormatted: true },
    { label: "Waste Reduced", value: `${stats.wasteSaved} lbs`, icon: TrendingUp, color: "text-olive", isFormatted: true },
  ];

  return (
    <>
      <AppHeader title="Dashboard" />
      <motion.main
        className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto"
        variants={staggerContainer(0.08)}
        initial="hidden"
        animate="visible"
      >
        {/* Freshness overview */}
        <motion.div variants={fadeUp} className="mb-8">
          <Card variant="elevated" className="bg-gradient-to-br from-olive/5 to-terracotta/5">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <ExpiryRing
                daysLeft={stats.freshnessScore / 5}
                totalDays={20}
                size={120}
                strokeWidth={8}
              />
              <div className="text-center sm:text-left">
                <h2 className="font-display text-2xl font-semibold mb-1">
                  Kitchen Freshness: {stats.freshnessScore}%
                </h2>
                <p className="text-charcoal-muted dark:text-cream/60 mb-3">
                  {expiringItems.length} items need attention this week
                </p>
                <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                  {expiringItems.slice(0, 3).map((item) => (
                    <Badge key={item.id} variant="terracotta">
                      {item.name}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Quick stats */}
        <motion.div variants={fadeUp} className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} hover padding="md">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-charcoal-muted dark:text-cream/50 mb-1">
                      {stat.label}
                    </p>
                    <p className="font-display text-2xl font-semibold">
                      {stat.isFormatted ? stat.value : stat.value}
                    </p>
                  </div>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </Card>
            );
          })}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Expiry alerts */}
          <motion.div variants={fadeUp} className="lg:col-span-2">
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Expiry Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                {expiringItems.length === 0 ? (
                  <p className="text-charcoal-muted text-sm">All items are fresh!</p>
                ) : (
                  <div className="space-y-4">
                    {expiringItems.map((item) => {
                      const days = daysUntil(item.expiryDate);
                      return (
                        <motion.div
                          key={item.id}
                          className="flex items-center gap-4 p-3 rounded-xl hover:bg-charcoal/3 dark:hover:bg-white/3 transition-colors"
                          whileHover={{ x: 4 }}
                        >
                          {item.image && (
                            <Image
                              src={item.image}
                              alt={item.name}
                              width={48}
                              height={48}
                              className="rounded-lg object-cover"
                            />
                          )}
                          <ExpiryRing daysLeft={Math.max(days, 0)} size={48} strokeWidth={3} />
                          <div className="flex-1 min-w-0">
                            <p className="font-body font-medium truncate">{item.name}</p>
                            <p className="text-xs text-charcoal-muted">{item.location}</p>
                          </div>
                          <Badge
                            variant={days <= 1 ? "danger" : days <= 3 ? "amber" : "olive"}
                          >
                            {getFreshnessLabel(days)}
                          </Badge>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Cook tonight */}
          <motion.div variants={fadeUp}>
            <Card
              variant="elevated"
              className="bg-gradient-to-br from-terracotta/10 to-olive/10 h-full"
            >
              <CardHeader>
                <div className="flex items-center gap-2">
                  <ChefHat className="h-5 w-5 text-terracotta" />
                  <CardTitle>Cook Tonight</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="relative rounded-xl overflow-hidden mb-4 aspect-video">
                  <Image
                    src={tonightRecipe.image}
                    alt={tonightRecipe.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">
                  {tonightRecipe.title}
                </h3>
                <p className="text-sm text-charcoal-muted dark:text-cream/60 mb-4">
                  {tonightRecipe.description}
                </p>
                <div className="flex gap-2 mb-4">
                  <Badge variant="outline">{tonightRecipe.prepTime + tonightRecipe.cookTime} min</Badge>
                  <Badge variant="outline">{tonightRecipe.calories} cal</Badge>
                  <Badge variant="olive">Uses inventory</Badge>
                </div>
                <Link href={`/app/recipes/${tonightRecipe.id}`}>
                  <Button className="w-full group">
                    View Recipe
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Low stock nudges */}
        {lowStockItems.length > 0 && (
          <motion.div variants={fadeUp} className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Restock Nudges</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {lowStockItems.map((item) => (
                    <motion.div
                      key={item.id}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber/10 border border-amber/20"
                      whileHover={{ scale: 1.02 }}
                    >
                      <Package className="h-4 w-4 text-amber" />
                      <span className="text-sm font-medium">{item.name}</span>
                      <Badge variant="amber">{item.quantity} left</Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </motion.main>
    </>
  );
}
