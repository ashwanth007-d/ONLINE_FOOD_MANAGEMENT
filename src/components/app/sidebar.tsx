"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  CalendarDays,
  ShoppingCart,
  ChefHat,
  BarChart3,
  Settings,
  Menu,
  X,
  LogOut,
  Moon,
  Sun,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";
import { useTheme } from "@/providers/theme-provider";
import Image from "next/image";

const navItems = [
  { href: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/inventory", label: "Inventory", icon: Package },
  { href: "/app/meal-planner", label: "Meal Planner", icon: CalendarDays },
  { href: "/app/grocery", label: "Grocery List", icon: ShoppingCart },
  { href: "/app/recipes", label: "Recipes", icon: ChefHat },
  { href: "/app/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/app/settings", label: "Settings", icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar, user } = useAppStore();
  const { theme, toggleTheme } = useTheme();

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-6 border-b border-charcoal/8 dark:border-white/10">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-terracotta flex items-center justify-center">
            <span className="text-white font-display font-bold">F</span>
          </div>
          <span className="font-display text-lg font-semibold">FreshFlow</span>
        </Link>
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-1.5 rounded-lg hover:bg-charcoal/5"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} onClick={() => sidebarOpen && toggleSidebar()}>
              <motion.div
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl font-body text-sm transition-colors",
                  isActive
                    ? "bg-terracotta/10 text-terracotta font-medium"
                    : "text-charcoal-muted dark:text-cream/60 hover:bg-charcoal/5 dark:hover:bg-white/5"
                )}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon className="h-5 w-5" />
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-terracotta"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-charcoal/8 dark:border-white/10 space-y-3">
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm text-charcoal-muted dark:text-cream/60 hover:bg-charcoal/5 dark:hover:bg-white/5 transition-colors"
        >
          {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>

        {user && (
          <div className="flex items-center gap-3 px-4 py-2">
            {user.avatar && (
              <Image
                src={user.avatar}
                alt={user.name}
                width={32}
                height={32}
                className="rounded-full object-cover"
              />
            )}
            <div className="flex-1 min-w-0">
              <p className="font-body text-sm font-medium truncate">{user.name}</p>
              <p className="font-body text-xs text-charcoal-muted dark:text-cream/50 truncate">
                {user.email}
              </p>
            </div>
            <button className="p-1.5 rounded-lg hover:bg-charcoal/5" aria-label="Sign out">
              <LogOut className="h-4 w-4 text-charcoal-muted" />
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white dark:bg-charcoal-light border-r border-charcoal/8 dark:border-white/10">
        {sidebarContent}
      </aside>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleSidebar}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 w-72 bg-white dark:bg-charcoal-light z-50 lg:hidden shadow-xl"
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export function AppHeader({ title }: { title: string }) {
  const { toggleSidebar } = useAppStore();

  return (
    <header className="sticky top-0 z-30 bg-cream/80 dark:bg-charcoal/80 backdrop-blur-xl border-b border-charcoal/8 dark:border-white/10">
      <div className="flex items-center gap-4 px-4 sm:px-6 lg:px-8 h-16">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-lg hover:bg-charcoal/5"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="font-display text-xl font-semibold">{title}</h1>
      </div>
    </header>
  );
}
