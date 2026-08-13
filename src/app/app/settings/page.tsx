"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { AppHeader } from "@/components/app/sidebar";
import { Card, CardHeader, CardTitle, Toggle, Input, Button, toast } from "@/components/ui";
import { useTheme } from "@/providers/theme-provider";
import { useAppStore } from "@/store/app-store";
import { fadeUp, staggerContainer } from "@/lib/utils";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const user = useAppStore((s) => s.user);

  return (
    <>
      <AppHeader title="Settings" />
      <motion.main
        className="p-4 sm:p-6 lg:p-8 max-w-2xl mx-auto space-y-6"
        variants={staggerContainer(0.08)}
        initial="hidden"
        animate="visible"
      >
        {/* Profile */}
        <motion.div variants={fadeUp}>
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Profile</CardTitle>
            </CardHeader>
            <div className="flex items-center gap-4 mb-6">
              {user?.avatar && (
                <Image
                  src={user.avatar}
                  alt={user.name}
                  width={64}
                  height={64}
                  className="rounded-full object-cover"
                />
              )}
              <div>
                <p className="font-body font-medium">{user?.name}</p>
                <p className="text-sm text-charcoal-muted">{user?.email}</p>
              </div>
            </div>
            <div className="space-y-4">
              <Input label="Display name" defaultValue={user?.name} />
              <Input label="Email" type="email" defaultValue={user?.email} />
              <Button
                onClick={() =>
                  toast({ title: "Saved", description: "Profile updated.", type: "success" })
                }
              >
                Save Changes
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Appearance */}
        <motion.div variants={fadeUp}>
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
            </CardHeader>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-body font-medium">Dark Mode</p>
                  <p className="text-sm text-charcoal-muted">
                    Switch between light and dark themes
                  </p>
                </div>
                <Toggle
                  checked={theme === "dark"}
                  onChange={(checked) => setTheme(checked ? "dark" : "light")}
                />
              </div>

              {/* Theme preview */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setTheme("light")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    theme === "light"
                      ? "border-terracotta shadow-md"
                      : "border-charcoal/10 hover:border-charcoal/20"
                  }`}
                >
                  <div className="h-16 rounded-lg bg-cream mb-2 flex items-center justify-center">
                    <div className="w-8 h-8 rounded-lg bg-terracotta/20" />
                  </div>
                  <p className="text-sm font-medium">Light</p>
                </button>
                <button
                  onClick={() => setTheme("dark")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    theme === "dark"
                      ? "border-terracotta shadow-md"
                      : "border-charcoal/10 hover:border-charcoal/20"
                  }`}
                >
                  <div className="h-16 rounded-lg bg-charcoal mb-2 flex items-center justify-center">
                    <div className="w-8 h-8 rounded-lg bg-terracotta/40" />
                  </div>
                  <p className="text-sm font-medium">Dark</p>
                </button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Notifications */}
        <motion.div variants={fadeUp}>
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
            </CardHeader>
            <div className="space-y-4">
              <NotificationToggle label="Expiry alerts" defaultChecked />
              <NotificationToggle label="Low stock reminders" defaultChecked />
              <NotificationToggle label="Weekly meal plan summary" />
              <NotificationToggle label="Grocery list updates" defaultChecked />
            </div>
          </Card>
        </motion.div>

        {/* Account */}
        <motion.div variants={fadeUp}>
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Account</CardTitle>
            </CardHeader>
            <div className="space-y-3">
              <Button variant="outline" className="w-full">
                Change Password
              </Button>
              <Button variant="outline" className="w-full">
                Connect Google Account
              </Button>
              <Button
                variant="ghost"
                className="w-full text-terracotta hover:bg-terracotta/10"
              >
                Delete Account
              </Button>
            </div>
          </Card>
        </motion.div>
      </motion.main>
    </>
  );
}

function NotificationToggle({
  label,
  defaultChecked = false,
}: {
  label: string;
  defaultChecked?: boolean;
}) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <div className="flex items-center justify-between">
      <p className="font-body text-sm">{label}</p>
      <Toggle checked={checked} onChange={setChecked} />
    </div>
  );
}
