"use client";

import { AppSidebar } from "@/components/app/sidebar";
import { PageTransition } from "@/components/app/page-transition";
import { useInventorySync } from "@/hooks/use-inventory-sync";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  useInventorySync();

  return (
    <div className="min-h-screen bg-cream dark:bg-charcoal">
      <AppSidebar />
      <div className="lg:pl-64">
        <PageTransition>{children}</PageTransition>
      </div>
    </div>
  );
}
