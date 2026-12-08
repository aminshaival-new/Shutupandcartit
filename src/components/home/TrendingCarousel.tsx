"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Star, TrendingUp } from "lucide-react";
import { PRODUCTS } from "@/lib/demo-data";
import { formatPrice } from "@/lib/utils";

const trending = [...PRODUCTS.filter((p) => p.trending), ...PRODUCTS.filter((p) => p.trending)];

export function TrendingCarousel() {
  return (
    <section className="py-20 overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3"
        >
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(255,107,53,0.1)] border border-[rgba(255,107,53,0.2)]">
            <TrendingUp className="w-4 h-4 text-[#FF6B35]" />
            <span className="text-sm font-semibold text-[#FF6B35]">Trending Right Now</span>
            <span className="w-2 h-2 rounded-full bg-[#FF6B35] animate-pulse" />
          </div>
          <h2 className="text-3xl font-black text-white">What&apos;s Hot This Week</h2>
        </motion.div>
      </div>

      {/* Infinite Marquee */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

        <div className="flex gap-5 marquee-track group py-2">
          {trending.map((product, i) => (
            <motion.div
              key={`${product.id}-${i}`}
              whileHover={{ scale: 1.03 }}
              className="glass-card rounded-2xl p-4 w-64 shrink-0 cursor-pointer"
              onClick={() => window.open(product.affiliate_url, "_blank", "noopener,noreferrer")}
            >
              <div className="relative h-40 rounded-xl overflow-hidden mb-3 bg-[#141414]">
                <Image src={product.image} alt={product.name} fill className="object-cover" />
                {product.discount > 0 && (
                  <div className="absolute top-2 right-2 bg-[#00C853] text-white text-xs font-bold px-2 py-1 rounded-lg">
                    -{product.discount}%
                  </div>
                )}
              </div>
              <p className="text-xs text-[#FF6B35] font-semibold uppercase tracking-wide mb-1">{product.category}</p>
              <h3 className="text-sm font-bold text-white line-clamp-2 mb-2 leading-tight">{product.name}</h3>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-lg font-bold text-white">{formatPrice(product.price)}</span>
                  {product.original_price > product.price && (
                    <span className="text-xs text-[#9CA3AF] line-through ml-1">{formatPrice(product.original_price)}</span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-[#FF9F43] fill-[#FF9F43]" />
                  <span className="text-sm font-semibold text-white">{product.rating}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
