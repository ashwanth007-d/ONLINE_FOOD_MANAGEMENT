"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { AppHeader } from "@/components/app/sidebar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";
import { CountUp } from "@/components/motion/scroll-reveal";
import { mockAnalytics, mockDashboardStats } from "@/data/mock-data";
import { formatCurrency } from "@/lib/utils";

const COLORS = ["#6B7F3B", "#C4714A", "#D4A853", "#1C1C1E", "#8FA055"];

function AnimatedChart({ children }: { children: React.ReactNode }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function AnalyticsPage() {
  const { wasteReduction, spending, categoryBreakdown } = mockAnalytics;

  return (
    <>
      <AppHeader title="Analytics" />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Hero stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: "Waste Saved This Month", value: mockDashboardStats.wasteSaved, suffix: " lbs", decimals: 1 },
            { label: "Money Saved", value: mockDashboardStats.moneySaved, prefix: "$", decimals: 0 },
            { label: "Freshness Score", value: mockDashboardStats.freshnessScore, suffix: "%", decimals: 0 },
          ].map((stat) => (
            <Card key={stat.label} variant="elevated">
              <p className="text-xs text-charcoal-muted mb-1">{stat.label}</p>
              <p className="font-display text-3xl font-semibold">
                <CountUp
                  end={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </p>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Waste reduction */}
          <AnimatedChart>
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Waste Reduction</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={wasteReduction}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1C1C1E10" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 12,
                        border: "none",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="saved" name="Saved (lbs)" fill="#6B7F3B" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="wasted" name="Wasted (lbs)" fill="#C4714A" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </AnimatedChart>

          {/* Spending trends */}
          <AnimatedChart>
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Spending Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={spending}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1C1C1E10" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
                    <Tooltip
                      formatter={(value: number) => [formatCurrency(value), "Spent"]}
                      contentStyle={{
                        borderRadius: 12,
                        border: "none",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="amount"
                      stroke="#C4714A"
                      strokeWidth={3}
                      dot={{ fill: "#C4714A", r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </AnimatedChart>

          {/* Category breakdown */}
          <AnimatedChart>
            <Card variant="elevated" className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Spending by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={categoryBreakdown}
                      dataKey="value"
                      nameKey="category"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label={({ category, value }) => `${category} ${value}%`}
                    >
                      {categoryBreakdown.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </AnimatedChart>
        </div>
      </main>
    </>
  );
}
