export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  expiryDate: string;
  location: string;
  image?: string;
  lowStockThreshold: number;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  tags: string[];
  ingredients: string[];
  steps: string[];
  difficulty: "easy" | "medium" | "hard";
}

export interface GroceryItem {
  id: string;
  name: string;
  quantity: string;
  category: string;
  checked: boolean;
  fromMealPlan?: boolean;
  fromLowStock?: boolean;
}

export interface MealPlanEntry {
  id: string;
  day: string;
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  recipeId: string;
  recipe?: Recipe;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface DashboardStats {
  totalItems: number;
  expiringSoon: number;
  lowStock: number;
  wasteSaved: number;
  moneySaved: number;
  freshnessScore: number;
}

export interface AnalyticsData {
  wasteReduction: { month: string; saved: number; wasted: number }[];
  spending: { month: string; amount: number }[];
  categoryBreakdown: { category: string; value: number }[];
}
