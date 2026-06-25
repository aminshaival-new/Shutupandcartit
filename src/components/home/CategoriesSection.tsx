"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/lib/demo-data";

export function CategoriesSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <span className="text-sm font-semibold text-[#FF6B35] uppercase tracking-widest mb-3 block">Browse by Category</span>
        <h2 className="text-4xl font-black text-[#0A0A0A]">
          Whatever You Need,{" "}
          <span className="text-gradient">We&apos;ve Got It</span>
        </h2>
        <p className="text-[#6B7280] mt-3 text-lg max-w-2xl mx-auto">
          From the latest tech to the best fitness gear—curated across 10 categories.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
          >
            <Link
              href={`/products?category=${cat.slug}`}
              className="group flex flex-col items-center gap-3 p-5 glass-card rounded-2xl hover:border-[rgba(255,107,53,0.25)] transition-all duration-300 hover:shadow-[0_12px_36px_rgba(0,0,0,0.10)] hover:-translate-y-1"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: `${cat.color}18`, border: `1px solid ${cat.color}30` }}
              >
                {cat.icon}
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-[#0A0A0A] group-hover:text-[#FF6B35] transition-colors">{cat.name}</p>
                <p className="text-xs text-[#6B7280] mt-0.5">{cat.product_count} products</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
