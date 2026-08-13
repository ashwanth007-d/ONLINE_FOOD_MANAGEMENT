"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { InventoryItem, GroceryItem, MealPlanEntry } from "@/types";
import {
  mockInventory,
  mockGroceryList,
  mockMealPlan,
  mockUser,
} from "@/data/mock-data";

interface AppState {
  user: typeof mockUser | null;
  inventory: InventoryItem[];
  groceryList: GroceryItem[];
  mealPlan: MealPlanEntry[];
  sidebarOpen: boolean;
  inventoryView: "grid" | "list";

  setUser: (user: typeof mockUser | null) => void;
  toggleSidebar: () => void;
  setInventoryView: (view: "grid" | "list") => void;

  addInventoryItem: (item: InventoryItem) => void;
  removeInventoryItem: (id: string) => void;
  updateInventoryItem: (id: string, updates: Partial<InventoryItem>) => void;
  reorderInventory: (items: InventoryItem[]) => void;

  toggleGroceryItem: (id: string) => void;
  removeGroceryItem: (id: string) => void;
  addGroceryItem: (item: GroceryItem) => void;

  updateMealPlan: (entries: MealPlanEntry[]) => void;
  addMealPlanEntry: (entry: MealPlanEntry) => void;
  removeMealPlanEntry: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: mockUser,
      inventory: mockInventory,
      groceryList: mockGroceryList,
      mealPlan: mockMealPlan,
      sidebarOpen: false,
      inventoryView: "grid",

      setUser: (user) => set({ user }),
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
      setInventoryView: (view) => set({ inventoryView: view }),

      addInventoryItem: (item) =>
        set((s) => ({ inventory: [...s.inventory, item] })),
      removeInventoryItem: (id) =>
        set((s) => ({ inventory: s.inventory.filter((i) => i.id !== id) })),
      updateInventoryItem: (id, updates) =>
        set((s) => ({
          inventory: s.inventory.map((i) =>
            i.id === id ? { ...i, ...updates } : i
          ),
        })),
      reorderInventory: (items) => set({ inventory: items }),

      toggleGroceryItem: (id) =>
        set((s) => ({
          groceryList: s.groceryList.map((g) =>
            g.id === id ? { ...g, checked: !g.checked } : g
          ),
        })),
      removeGroceryItem: (id) =>
        set((s) => ({
          groceryList: s.groceryList.filter((g) => g.id !== id),
        })),
      addGroceryItem: (item) =>
        set((s) => ({ groceryList: [...s.groceryList, item] })),

      updateMealPlan: (entries) => set({ mealPlan: entries }),
      addMealPlanEntry: (entry) =>
        set((s) => ({ mealPlan: [...s.mealPlan, entry] })),
      removeMealPlanEntry: (id) =>
        set((s) => ({
          mealPlan: s.mealPlan.filter((m) => m.id !== id),
        })),
    }),
    {
      name: "freshflow-store",
      partialize: (state) => ({
        inventory: state.inventory,
        groceryList: state.groceryList,
        mealPlan: state.mealPlan,
        inventoryView: state.inventoryView,
      }),
    }
  )
);
