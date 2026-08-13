"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Input, Button } from "@/components/ui";
import { toast } from "@/components/ui/toast";

const footerLinks = {
  Product: ["Features", "Pricing", "Integrations", "Changelog"],
  Company: ["About", "Blog", "Careers", "Press"],
  Resources: ["Help Center", "Community", "API Docs", "Status"],
  Legal: ["Privacy", "Terms", "Cookies"],
};

export function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({ title: "Subscribed!", description: "Welcome to the FreshFlow newsletter.", type: "success" });
      setEmail("");
    }
  };

  return (
    <footer className="relative bg-charcoal text-cream pt-20 pb-8 grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-terracotta flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg">F</span>
              </div>
              <span className="font-display text-xl font-semibold">FreshFlow</span>
            </Link>
            <p className="font-body text-cream/60 max-w-sm mb-6">
              Your kitchen, predicted. Manage food inventory, plan meals, and
              reduce waste with AI-powered insights.
            </p>
            <form onSubmit={handleNewsletter} className="flex gap-2 max-w-md">
              <Input
                label="Email address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-charcoal-light border-white/10 text-cream"
              />
              <Button type="submit" className="shrink-0 self-end mb-0">
                Subscribe
              </Button>
            </form>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="font-body font-semibold text-sm mb-4">{category}</h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="font-body text-sm text-cream/50 hover:text-terracotta-light transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-sm text-cream/40">
            © {new Date().getFullYear()} FreshFlow. All rights reserved.
          </p>
          <div className="flex gap-4">
            {["Twitter", "Instagram", "GitHub"].map((social) => (
              <motion.a
                key={social}
                href="#"
                className="text-sm text-cream/40 hover:text-cream transition-colors"
                whileHover={{ y: -2 }}
              >
                {social}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
