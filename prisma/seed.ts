import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding FreshFlow database...");

  const passwordHash = await bcrypt.hash("password123", 12);

  const user = await prisma.user.upsert({
    where: { email: "sarah@freshflow.app" },
    update: {},
    create: {
      email: "sarah@freshflow.app",
      name: "Sarah Chen",
      passwordHash,
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
  });

  const recipes = [
    {
      title: "Pan-Seared Salmon with Spinach",
      description: "Quick, healthy dinner using ingredients you already have.",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop",
      prepTime: 10, cookTime: 15, servings: 2, calories: 420, protein: 38, carbs: 8, fat: 26,
      tags: ["Quick", "High Protein", "Uses Inventory"],
      ingredients: ["2 salmon fillets", "2 cups spinach", "2 tbsp olive oil", "Salt & pepper", "Lemon wedge"],
      steps: ["Pat salmon dry and season.", "Heat oil in pan over medium-high.", "Sear salmon 4 min per side.", "Wilt spinach in same pan.", "Serve with lemon."],
      difficulty: "easy",
    },
    {
      title: "Avocado Toast with Poached Eggs",
      description: "Classic breakfast elevated with fresh avocados and farm eggs.",
      image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop",
      prepTime: 5, cookTime: 10, servings: 2, calories: 380, protein: 18, carbs: 32, fat: 22,
      tags: ["Breakfast", "Vegetarian"],
      ingredients: ["2 slices sourdough", "1 avocado", "2 eggs", "Cherry tomatoes", "Red pepper flakes"],
      steps: ["Toast bread until golden.", "Mash avocado with salt.", "Poach eggs 3 minutes.", "Assemble and garnish."],
      difficulty: "easy",
    },
    {
      title: "Chicken & Rice Bowl",
      description: "Meal prep friendly bowl with tender chicken and fluffy basmati.",
      image: "https://images.unsplash.com/photo-1603133872871-684760365b36?w=400&h=300&fit=crop",
      prepTime: 15, cookTime: 25, servings: 4, calories: 520, protein: 42, carbs: 48, fat: 14,
      tags: ["Meal Prep", "High Protein"],
      ingredients: ["4 chicken breasts", "2 cups basmati rice", "Mixed vegetables", "Soy sauce", "Ginger & garlic"],
      steps: ["Cook rice according to package.", "Season and grill chicken.", "Sauté vegetables.", "Slice chicken and assemble bowls."],
      difficulty: "medium",
    },
  ];

  for (const recipe of recipes) {
    const id = recipe.title.toLowerCase().replace(/\s+/g, "-");
    await prisma.recipe.upsert({
      where: { id },
      update: recipe,
      create: { id, ...recipe },
    });
  }

  const inventoryItems = [
    { name: "Organic Spinach", category: "Produce", quantity: 2, unit: "bags", expiryDate: daysFromNow(2), location: "Fridge", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=200&h=200&fit=crop", lowStockThreshold: 1 },
    { name: "Free-Range Eggs", category: "Dairy", quantity: 8, unit: "eggs", expiryDate: daysFromNow(7), location: "Fridge", image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=200&h=200&fit=crop", lowStockThreshold: 4 },
    { name: "Salmon Fillet", category: "Protein", quantity: 2, unit: "fillets", expiryDate: daysFromNow(1), location: "Fridge", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=200&h=200&fit=crop", lowStockThreshold: 1 },
    { name: "Avocados", category: "Produce", quantity: 3, unit: "pcs", expiryDate: daysFromNow(3), location: "Counter", image: "https://images.unsplash.com/photo-1523049673857-eb18f1d979b1?w=200&h=200&fit=crop", lowStockThreshold: 2 },
    { name: "Greek Yogurt", category: "Dairy", quantity: 1, unit: "tub", expiryDate: daysFromNow(5), location: "Fridge", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&h=200&fit=crop", lowStockThreshold: 1 },
  ];

  await prisma.inventoryItem.deleteMany({ where: { userId: user.id } });
  for (const item of inventoryItems) {
    await prisma.inventoryItem.create({ data: { ...item, userId: user.id } });
  }

  await prisma.groceryItem.deleteMany({ where: { userId: user.id } });
  const groceryItems = [
    { name: "Fresh Mozzarella", quantity: "8 oz", category: "Dairy", fromMealPlan: true },
    { name: "Mushrooms", quantity: "8 oz", category: "Produce", fromMealPlan: true },
    { name: "Bananas", quantity: "1 bunch", category: "Produce", fromLowStock: true },
    { name: "Almond Milk", quantity: "1 carton", category: "Dairy", fromLowStock: true },
  ];
  for (const item of groceryItems) {
    await prisma.groceryItem.create({ data: { ...item, userId: user.id } });
  }

  console.log("✅ Seed complete!");
  console.log(`   User: sarah@freshflow.app / password123`);
}

function daysFromNow(days: number): Date {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
