"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Star, ExternalLink, TrendingUp, Zap } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  index?: number;
  variant?: "default" | "compact" | "featured";
}

export function ProductCard({ product, index = 0, variant = "default" }: ProductCardProps) {
  const handleAffiliateClick = () => {
    // Track click
    if (product.affiliate_url) {
      window.open(product.affiliate_url, "_blank", "noopener,noreferrer");
    }
  };

  if (variant === "compact") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05, duration: 0.4 }}
        className="glass-card rounded-2xl p-4 card-hover group cursor-pointer"
        onClick={handleAffiliateClick}
      >
        <div className="flex gap-4">
          <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#141414] shrink-0">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-[#FF6B35] font-medium mb-1">{product.category}</p>
            <h3 className="text-sm font-semibold text-white line-clamp-2 group-hover:text-[#FF9F43] transition-colors">{product.name}</h3>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-white font-bold">{formatPrice(product.price)}</span>
              {product.discount > 0 && (
                <span className="text-xs text-[#00C853] font-semibold">-{product.discount}%</span>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  if (variant === "featured") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1, duration: 0.5 }}
        className="glass-card rounded-2xl overflow-hidden animated-border group relative"
      >
        <div className="relative h-56 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute top-3 left-3 flex gap-2">
            {product.trending && (
              <Badge variant="primary" size="sm">
                <TrendingUp className="w-3 h-3" /> Trending
              </Badge>
            )}
            {product.discount > 0 && (
              <Badge variant="success" size="sm">-{product.discount}%</Badge>
            )}
          </div>
        </div>
        <div className="p-5">
          <p className="text-xs text-[#FF6B35] font-medium mb-1.5 uppercase tracking-wide">{product.category}</p>
          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#FF9F43] transition-colors leading-tight">
            {product.name}
          </h3>
          <p className="text-sm text-[#9CA3AF] line-clamp-2 mb-4">{product.short_description}</p>
          <div className="flex items-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? "text-[#FF9F43] fill-[#FF9F43]" : "text-[#9CA3AF]"}`} />
            ))}
            <span className="text-xs text-[#9CA3AF] ml-1">({product.review_count.toLocaleString()})</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-white">{formatPrice(product.price)}</span>
              {product.original_price > product.price && (
                <span className="text-sm text-[#9CA3AF] line-through ml-2">{formatPrice(product.original_price)}</span>
              )}
            </div>
            <Button size="sm" onClick={handleAffiliateClick} icon={<ExternalLink className="w-3.5 h-3.5" />} iconPosition="right">
              View Deal
            </Button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card rounded-2xl overflow-hidden group relative flex flex-col"
      style={{ borderColor: "rgba(255,255,255,0.08)" }}
    >
      {/* Image */}
      <Link href={`/products/${product.slug}`} className="relative h-52 overflow-hidden block bg-[#141414]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.trending && (
            <Badge variant="primary" size="sm">
              <TrendingUp className="w-3 h-3" /> Hot
            </Badge>
          )}
          {product.featured && (
            <Badge variant="warning" size="sm">
              <Zap className="w-3 h-3" /> Staff Pick
            </Badge>
          )}
        </div>

        {product.discount > 0 && (
          <div className="absolute top-3 right-3 w-12 h-12 rounded-full bg-gradient-to-br from-[#00C853] to-[#00A040] flex items-center justify-center shadow-lg">
            <span className="text-white text-xs font-bold">-{product.discount}%</span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <Link href={`/products/${product.slug}`}>
          <p className="text-xs text-[#FF6B35] font-semibold uppercase tracking-wider mb-1.5">{product.category}</p>
          <h3 className="text-base font-bold text-white group-hover:text-[#FF9F43] transition-colors leading-tight mb-2 line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-[#9CA3AF] line-clamp-2 mb-3 flex-1">{product.short_description}</p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-4">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? "text-[#FF9F43] fill-[#FF9F43]" : "text-[#9CA3AF]"}`} />
            ))}
          </div>
          <span className="text-sm font-semibold text-white">{product.rating}</span>
          <span className="text-xs text-[#9CA3AF]">({product.review_count.toLocaleString()})</span>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="text-xl font-bold text-white shrink-0">{formatPrice(product.price)}</span>
            {product.original_price > product.price && (
              <span className="text-sm text-[#9CA3AF] line-through shrink-0">{formatPrice(product.original_price)}</span>
            )}
          </div>
          <Button
            size="sm"
            onClick={handleAffiliateClick}
            icon={<ExternalLink className="w-3.5 h-3.5" />}
            iconPosition="right"
            className="shrink-0"
          >
            Get Deal
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
