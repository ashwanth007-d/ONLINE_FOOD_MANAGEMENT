"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import { Grid3X3, List, Plus, Search, Filter, Archive } from "lucide-react";
import { AppHeader } from "@/components/app/sidebar";
import {
  Card,
  Badge,
  Button,
  ExpiryRing,
  Input,
  Modal,
  toast,
} from "@/components/ui";
import { useAppStore } from "@/store/app-store";
import { daysUntil, getFreshnessLabel, cn } from "@/lib/utils";
import type { InventoryItem } from "@/types";

const categories = ["All", "Produce", "Dairy", "Protein", "Pantry", "Bakery"];

export default function InventoryPage() {
  const { inventory, inventoryView, setInventoryView, removeInventoryItem, reorderInventory, addInventoryItem } =
    useAppStore();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState<"expiry" | "name">("expiry");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItem, setNewItem] = useState({ name: "", category: "Produce", quantity: 1, unit: "pcs" });

  const filtered = useMemo(() => {
    let items = [...inventory];
    if (search) {
      items = items.filter((i) =>
        i.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (category !== "All") {
      items = items.filter((i) => i.category === category);
    }
    items.sort((a, b) =>
      sortBy === "expiry"
        ? daysUntil(a.expiryDate) - daysUntil(b.expiryDate)
        : a.name.localeCompare(b.name)
    );
    return items;
  }, [inventory, search, category, sortBy]);

  const handleAdd = () => {
    if (!newItem.name) return;
    const item: InventoryItem = {
      id: `inv-${Date.now()}`,
      name: newItem.name,
      category: newItem.category,
      quantity: newItem.quantity,
      unit: newItem.unit,
      expiryDate: new Date(Date.now() + 7 * 86400000).toISOString(),
      location: "Fridge",
      lowStockThreshold: 1,
    };
    addInventoryItem(item);
    toast({ title: "Item added", description: `${item.name} added to inventory.`, type: "success" });
    setShowAddModal(false);
    setNewItem({ name: "", category: "Produce", quantity: 1, unit: "pcs" });
  };

  const handleArchive = (id: string, name: string) => {
    removeInventoryItem(id);
    toast({ title: "Archived", description: `${name} removed from inventory.`, type: "info" });
  };

  return (
    <>
      <AppHeader title="Inventory" />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal-muted z-10" />
            <Input
              placeholder="Search items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-11"
            />
          </div>
          <div className="flex gap-2">
            <div className="flex rounded-xl border border-charcoal/10 overflow-hidden">
              <button
                onClick={() => setInventoryView("grid")}
                className={cn(
                  "p-2.5 transition-colors",
                  inventoryView === "grid" ? "bg-terracotta/10 text-terracotta" : "hover:bg-charcoal/5"
                )}
                aria-label="Grid view"
              >
                <Grid3X3 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setInventoryView("list")}
                className={cn(
                  "p-2.5 transition-colors",
                  inventoryView === "list" ? "bg-terracotta/10 text-terracotta" : "hover:bg-charcoal/5"
                )}
                aria-label="List view"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
            <Button onClick={() => setShowAddModal(true)}>
              <Plus className="h-4 w-4" />
              Add Item
            </Button>
          </div>
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-body transition-colors",
                category === cat
                  ? "bg-terracotta text-white"
                  : "bg-charcoal/5 dark:bg-white/5 hover:bg-charcoal/10"
              )}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              layout
            >
              {cat}
            </motion.button>
          ))}
          <button
            onClick={() => setSortBy(sortBy === "expiry" ? "name" : "expiry")}
            className="px-4 py-2 rounded-full text-sm font-body bg-charcoal/5 dark:bg-white/5 hover:bg-charcoal/10 flex items-center gap-1.5"
          >
            <Filter className="h-3.5 w-3.5" />
            Sort: {sortBy === "expiry" ? "Expiry" : "Name"}
          </button>
        </div>

        {/* Inventory grid/list */}
        <AnimatePresence mode="wait">
          {inventoryView === "grid" ? (
            <motion.div
              key="grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {filtered.map((item) => (
                <InventoryGridCard
                  key={item.id}
                  item={item}
                  onArchive={() => handleArchive(item.id, item.name)}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Reorder.Group
                axis="y"
                values={filtered}
                onReorder={(items) => reorderInventory(items)}
                className="space-y-2"
              >
                {filtered.map((item) => (
                  <InventoryListItem
                    key={item.id}
                    item={item}
                    onArchive={() => handleArchive(item.id, item.name)}
                  />
                ))}
              </Reorder.Group>
            </motion.div>
          )}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-6xl mb-4"
            >
              🥗
            </motion.div>
            <p className="font-display text-xl mb-2">Your pantry is empty</p>
            <p className="text-charcoal-muted text-sm mb-4">
              Add items to start tracking freshness
            </p>
            <Button onClick={() => setShowAddModal(true)}>
              <Plus className="h-4 w-4" /> Add First Item
            </Button>
          </div>
        )}
      </main>

      <Modal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Quick Add Item"
        description="Scan a barcode or enter details manually"
      >
        <div className="space-y-4">
          <Input
            label="Item name"
            value={newItem.name}
            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Quantity"
              type="number"
              value={newItem.quantity}
              onChange={(e) =>
                setNewItem({ ...newItem, quantity: parseInt(e.target.value) || 1 })
              }
            />
            <Input
              label="Unit"
              value={newItem.unit}
              onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
            />
          </div>
          <select
            value={newItem.category}
            onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
            className="w-full h-14 px-4 rounded-xl border-2 border-charcoal/10 bg-white dark:bg-charcoal-light font-body"
          >
            {categories.filter((c) => c !== "All").map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <Button onClick={handleAdd} className="w-full" loading={false}>
            Add to Inventory
          </Button>
        </div>
      </Modal>
    </>
  );
}

function InventoryGridCard({
  item,
  onArchive,
}: {
  item: InventoryItem;
  onArchive: () => void;
}) {
  const days = daysUntil(item.expiryDate);

  return (
    <Card variant="elevated" padding="none" className="group overflow-hidden">
      <div className="relative aspect-square">
        {item.image && (
          <Image src={item.image} alt={item.name} fill className="object-cover" />
        )}
        <div className="absolute top-3 right-3">
          <ExpiryRing daysLeft={Math.max(days, 0)} size={44} strokeWidth={3} />
        </div>
        <button
          onClick={onArchive}
          className="absolute top-3 left-3 p-2 rounded-lg bg-white/80 opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="Archive item"
        >
          <Archive className="h-4 w-4" />
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-body font-medium truncate">{item.name}</h3>
        <div className="flex items-center justify-between mt-2">
          <Badge variant="outline">{item.category}</Badge>
          <span className="text-xs text-charcoal-muted">
            {item.quantity} {item.unit}
          </span>
        </div>
        <Badge
          variant={days <= 1 ? "danger" : days <= 3 ? "amber" : "olive"}
          className="mt-2"
        >
          {getFreshnessLabel(days)}
        </Badge>
      </div>
    </Card>
  );
}

function InventoryListItem({
  item,
  onArchive,
}: {
  item: InventoryItem;
  onArchive: () => void;
}) {
  const days = daysUntil(item.expiryDate);

  return (
    <Reorder.Item
      value={item}
      className="flex items-center gap-4 p-4 bg-white dark:bg-charcoal-light rounded-xl border border-charcoal/8 dark:border-white/10 cursor-grab active:cursor-grabbing"
      whileDrag={{ scale: 1.02, boxShadow: "0 8px 24px rgba(0,0,0,0.1)" }}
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
      <ExpiryRing daysLeft={Math.max(days, 0)} size={40} strokeWidth={3} />
      <div className="flex-1 min-w-0">
        <p className="font-body font-medium truncate">{item.name}</p>
        <p className="text-xs text-charcoal-muted">
          {item.quantity} {item.unit} · {item.location}
        </p>
      </div>
      <Badge variant="outline">{item.category}</Badge>
      <Badge variant={days <= 1 ? "danger" : days <= 3 ? "amber" : "olive"}>
        {getFreshnessLabel(days)}
      </Badge>
      <button onClick={onArchive} className="p-2 rounded-lg hover:bg-charcoal/5" aria-label="Archive">
        <Archive className="h-4 w-4 text-charcoal-muted" />
      </button>
    </Reorder.Item>
  );
}
