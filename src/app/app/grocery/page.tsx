"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Sparkles, Trash2 } from "lucide-react";
import { AppHeader } from "@/components/app/sidebar";
import { Card, Badge, Button, Input, toast } from "@/components/ui";
import { useAppStore } from "@/store/app-store";
import { cn } from "@/lib/utils";

export default function GroceryPage() {
  const { groceryList, toggleGroceryItem, removeGroceryItem, addGroceryItem } =
    useAppStore();
  const [newItemName, setNewItemName] = useState("");

  const unchecked = groceryList.filter((g) => !g.checked);
  const checked = groceryList.filter((g) => g.checked);
  const fromMealPlan = groceryList.filter((g) => g.fromMealPlan && !g.checked);
  const fromLowStock = groceryList.filter((g) => g.fromLowStock && !g.checked);

  const handleAdd = () => {
    if (!newItemName.trim()) return;
    addGroceryItem({
      id: `groc-${Date.now()}`,
      name: newItemName.trim(),
      quantity: "1",
      category: "Other",
      checked: false,
    });
    setNewItemName("");
    toast({ title: "Added", description: "Item added to grocery list.", type: "success" });
  };

  const grouped = unchecked.reduce(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {} as Record<string, typeof groceryList>
  );

  return (
    <>
      <AppHeader title="Grocery List" />
      <main className="p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto">
        {/* Smart summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <Card variant="elevated" className="bg-olive/5">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-olive" />
              <div>
                <p className="font-body text-sm font-medium">From Meal Plan</p>
                <p className="text-2xl font-display font-semibold">{fromMealPlan.length}</p>
              </div>
            </div>
          </Card>
          <Card variant="elevated" className="bg-amber/5">
            <div className="flex items-center gap-3">
              <ShoppingCart className="h-5 w-5 text-amber" />
              <div>
                <p className="font-body text-sm font-medium">Low Stock Restock</p>
                <p className="text-2xl font-display font-semibold">{fromLowStock.length}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Add item */}
        <div className="flex gap-2 mb-8">
          <Input
            placeholder="Add item..."
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            className="flex-1"
          />
          <Button onClick={handleAdd}>Add</Button>
        </div>

        {/* Unchecked items by category */}
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category} className="mb-6">
            <h3 className="font-display text-lg font-semibold mb-3">{category}</h3>
            <div className="space-y-2">
              {items.map((item) => (
                <GroceryItemRow
                  key={item.id}
                  item={item}
                  onToggle={() => toggleGroceryItem(item.id)}
                  onRemove={() => removeGroceryItem(item.id)}
                />
              ))}
            </div>
          </div>
        ))}

        {/* Checked items */}
        {checked.length > 0 && (
          <div className="mt-8 pt-8 border-t border-charcoal/10">
            <h3 className="font-display text-lg font-semibold mb-3 text-charcoal-muted">
              Completed ({checked.length})
            </h3>
            <div className="space-y-2">
              {checked.map((item) => (
                <GroceryItemRow
                  key={item.id}
                  item={item}
                  onToggle={() => toggleGroceryItem(item.id)}
                  onRemove={() => removeGroceryItem(item.id)}
                />
              ))}
            </div>
          </div>
        )}

        {groceryList.length === 0 && (
          <div className="text-center py-16">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-6xl mb-4"
            >
              🛒
            </motion.div>
            <p className="font-display text-xl mb-2">List is empty</p>
            <p className="text-charcoal-muted text-sm">
              Plan meals or track inventory to auto-generate your list
            </p>
          </div>
        )}
      </main>
    </>
  );
}

function GroceryItemRow({
  item,
  onToggle,
  onRemove,
}: {
  item: { id: string; name: string; quantity: string; checked: boolean; fromMealPlan?: boolean; fromLowStock?: boolean };
  onToggle: () => void;
  onRemove: () => void;
}) {
  const [swipeX, setSwipeX] = useState(0);

  return (
    <motion.div
      className="relative overflow-hidden rounded-xl"
      drag="x"
      dragConstraints={{ left: -100, right: 0 }}
      dragElastic={0.1}
      onDragEnd={(_, info) => {
        if (info.offset.x < -80) onRemove();
        setSwipeX(0);
      }}
      onDrag={(_, info) => setSwipeX(info.offset.x)}
    >
      <div className="absolute inset-y-0 right-0 flex items-center px-4 bg-terracotta text-white">
        <Trash2 className="h-5 w-5" />
      </div>
      <motion.div
        className={cn(
          "flex items-center gap-4 p-4 bg-white dark:bg-charcoal-light rounded-xl border border-charcoal/8 dark:border-white/10 relative",
          item.checked && "opacity-50"
        )}
        style={{ x: swipeX }}
      >
        <button
          onClick={onToggle}
          className={cn(
            "w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all shrink-0",
            item.checked
              ? "bg-olive border-olive"
              : "border-charcoal/20 hover:border-terracotta"
          )}
          aria-label={item.checked ? "Uncheck item" : "Check item"}
        >
          <AnimatePresence>
            {item.checked && (
              <motion.svg
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-4 h-4 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
              >
                <motion.path
                  d="M5 13l4 4L19 7"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.svg>
            )}
          </AnimatePresence>
        </button>
        <div className="flex-1 min-w-0">
          <p className={cn("font-body font-medium", item.checked && "line-through")}>
            {item.name}
          </p>
          <p className="text-xs text-charcoal-muted">{item.quantity}</p>
        </div>
        {item.fromMealPlan && <Badge variant="olive">Meal Plan</Badge>}
        {item.fromLowStock && <Badge variant="amber">Restock</Badge>}
      </motion.div>
    </motion.div>
  );
}
