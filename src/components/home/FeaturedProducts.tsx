"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { PRODUCTS } from "@/lib/demo-data";

const featured = PRODUCTS.filter((p) => p.featured || p.trending).slice(0, 6);

export function FeaturedProducts() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Flame className="w-5 h-5 text-[#FF6B35]" />
            <span className="text-sm font-semibold text-[#FF6B35] uppercase tracking-widest">Staff Picks</span>
          </div>
          <h2 className="text-4xl font-black text-[#0A0A0A] leading-tight">
            Products We Can&apos;t Stop{" "}
            <span className="text-gradient">Raving About</span>
          </h2>
          <p className="text-[#6B7280] mt-2 text-lg">Tested, reviewed, and obsessed over by our team.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF6B35] hover:text-[#FF9F43] transition-colors group whitespace-nowrap"
          >
            View all products
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {featured.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
}
