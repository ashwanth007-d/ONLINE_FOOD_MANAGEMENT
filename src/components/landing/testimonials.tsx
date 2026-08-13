"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { testimonials, partnerLogos } from "@/data/mock-data";

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: (typeof testimonials)[0];
  index: number;
}) {
  return (
    <ScrollReveal delay={index * 0.15} direction="scale">
      <motion.div
        className="bg-white dark:bg-charcoal-light rounded-2xl p-8 border border-charcoal/8 dark:border-white/10 h-full"
        whileHover={{ y: -4, boxShadow: "0 16px 48px rgba(28,28,30,0.1)" }}
      >
        <div className="flex gap-1 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <span key={star} className="text-amber text-sm">
              ★
            </span>
          ))}
        </div>
        <p className="font-body text-charcoal dark:text-cream leading-relaxed mb-6">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
        <div className="flex items-center gap-3">
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
          <div>
            <p className="font-body font-medium text-sm text-charcoal dark:text-cream">
              {testimonial.name}
            </p>
            <p className="font-body text-xs text-charcoal-muted dark:text-cream/50">
              {testimonial.role}
            </p>
          </div>
        </div>
      </motion.div>
    </ScrollReveal>
  );
}

export function TestimonialsSection() {
  const doubled = [...partnerLogos, ...partnerLogos];

  return (
    <section id="testimonials" className="py-24 overflow-hidden">
      {/* Logo marquee */}
      <div className="mb-20">
        <p className="text-center font-body text-sm text-charcoal-muted dark:text-cream/50 mb-8 uppercase tracking-wider">
          Trusted by home cooks everywhere
        </p>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-cream dark:from-charcoal to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-cream dark:from-charcoal to-transparent z-10" />
          <div className="flex animate-marquee">
            {doubled.map((logo, i) => (
              <span
                key={i}
                className="flex-shrink-0 mx-8 font-display text-xl text-charcoal/30 dark:text-cream/20 whitespace-nowrap"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <h2 className="font-display text-display-sm text-charcoal dark:text-cream mb-4">
            Loved by thousands
          </h2>
          <p className="font-body text-charcoal-muted dark:text-cream/60 max-w-xl mx-auto">
            Real stories from people who transformed their kitchens with FreshFlow.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
