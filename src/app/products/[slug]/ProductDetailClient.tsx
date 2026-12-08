"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ExternalLink, Star, Check, X, ChevronRight, Share2,
  Bookmark, TrendingUp, Shield, Truck, RotateCcw
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ProductCard } from "@/components/products/ProductCard";
import { Product } from "@/types";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { REVIEWS } from "@/lib/demo-data";

interface Props {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({ product, related }: Props) {
  const [activeImage, setActiveImage] = useState(0);
  const images = [product.image, ...product.gallery.slice(1)];
  const reviews = REVIEWS.filter((r) => r.product_id === product.id);

  const handleBuy = () => {
    window.open(product.affiliate_url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#050505] pt-16">
      {/* Breadcrumb */}
      <div className="border-b border-[rgba(255,255,255,0.06)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm text-[#9CA3AF]">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/products" className="hover:text-white transition-colors">Products</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href={`/products?category=${product.category_slug}`} className="hover:text-white transition-colors">{product.category}</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white truncate max-w-xs">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <div className="relative h-96 sm:h-[480px] rounded-2xl overflow-hidden bg-[#0F0F0F] mb-3 border border-[rgba(255,255,255,0.08)]">
              <Image
                src={images[activeImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {product.discount > 0 && (
                <div className="absolute top-4 right-4">
                  <Badge variant="success" size="md">-{product.discount}% OFF</Badge>
                </div>
              )}
              {product.trending && (
                <div className="absolute top-4 left-4">
                  <Badge variant="primary" size="md">
                    <TrendingUp className="w-3.5 h-3.5" /> Trending
                  </Badge>
                </div>
              )}
            </div>
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImage === i ? "border-[#FF6B35]" : "border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.2)]"
                    }`}
                  >
                    <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-2 mb-3">
              <Link href={`/products?category=${product.category_slug}`} className="text-sm font-semibold text-[#FF6B35] hover:text-[#FF9F43] transition-colors uppercase tracking-wide">
                {product.category}
              </Link>
              <span className="text-[#9CA3AF]">•</span>
              <span className="text-sm text-[#9CA3AF]">{product.tags.slice(0, 3).join(", ")}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-white mb-4 leading-tight">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? "text-[#FF9F43] fill-[#FF9F43]" : "text-[#9CA3AF]"}`} />
                ))}
              </div>
              <span className="text-lg font-bold text-white">{product.rating}</span>
              <span className="text-[#9CA3AF]">({product.review_count.toLocaleString()} reviews)</span>
            </div>

            {/* Description */}
            <p className="text-[#9CA3AF] leading-relaxed mb-6">{product.description}</p>

            {/* Price */}
            <div className="flex items-baseline gap-4 mb-6">
              <span className="text-4xl font-black text-white">{formatPrice(product.price)}</span>
              {product.original_price > product.price && (
                <>
                  <span className="text-xl text-[#9CA3AF] line-through">{formatPrice(product.original_price)}</span>
                  <Badge variant="success" size="md">
                    Save {formatPrice(product.original_price - product.price)}
                  </Badge>
                </>
              )}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { icon: Shield, label: "Verified Deal" },
                { icon: Truck, label: "Free Shipping" },
                { icon: RotateCcw, label: "Easy Returns" },
              ].map((b) => (
                <div key={b.label} className="flex flex-col items-center gap-1.5 p-3 bg-[#0F0F0F] rounded-xl border border-[rgba(255,255,255,0.06)] text-center">
                  <b.icon className="w-5 h-5 text-[#FF6B35]" />
                  <span className="text-xs font-medium text-[#9CA3AF]">{b.label}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex gap-3 mb-6">
              <Button
                size="xl"
                icon={<ExternalLink className="w-5 h-5" />}
                iconPosition="right"
                onClick={handleBuy}
                className="flex-1"
              >
                Get This Deal
              </Button>
              <Button size="xl" variant="secondary" icon={<Bookmark className="w-5 h-5" />} className="w-14" />
              <Button size="xl" variant="secondary" icon={<Share2 className="w-5 h-5" />} className="w-14" />
            </div>

            <p className="text-xs text-[#9CA3AF] text-center">
              This is an affiliate link. We may earn a commission at no extra cost to you.{" "}
              <Link href="/affiliate-disclosure" className="underline hover:text-white">Learn more</Link>
            </p>
          </motion.div>
        </div>

        {/* Pros & Cons */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-6"
          >
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#00C853]/20 border border-[#00C853]/30 flex items-center justify-center">
                <Check className="w-3.5 h-3.5 text-[#00C853]" />
              </span>
              What We Love
            </h3>
            <ul className="space-y-3">
              {product.pros.map((pro, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#00C853] shrink-0 mt-0.5" />
                  <span className="text-[#9CA3AF] text-sm">{pro}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-2xl p-6"
          >
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                <X className="w-3.5 h-3.5 text-red-400" />
              </span>
              Worth Knowing
            </h3>
            <ul className="space-y-3">
              {product.cons.map((con, i) => (
                <li key={i} className="flex items-start gap-3">
                  <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span className="text-[#9CA3AF] text-sm">{con}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Reviews */}
        {reviews.length > 0 && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-white mb-6">Community Reviews</h2>
            <div className="grid md:grid-cols-2 gap-5">
              {reviews.map((review) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="glass-card rounded-2xl p-5"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#FF9F43] flex items-center justify-center text-white font-bold text-sm">
                        {review.user_name[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-white text-sm">{review.user_name}</p>
                        {review.verified && (
                          <span className="text-xs text-[#00C853] flex items-center gap-1">
                            <Check className="w-3 h-3" /> Verified Purchase
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? "text-[#FF9F43] fill-[#FF9F43]" : "text-[#9CA3AF]"}`} />
                      ))}
                    </div>
                  </div>
                  <h4 className="font-bold text-white mb-1">{review.title}</h4>
                  <p className="text-sm text-[#9CA3AF] leading-relaxed">{review.body}</p>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Related Products */}
        {related.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-white mb-6">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[rgba(5,5,5,0.95)] backdrop-blur-xl border-t border-[rgba(255,255,255,0.08)] p-4 sm:hidden">
        <div className="flex items-center justify-between gap-4 max-w-sm mx-auto">
          <div>
            <p className="text-sm font-bold text-white">{product.name.slice(0, 30)}...</p>
            <p className="text-[#FF6B35] font-black text-lg">{formatPrice(product.price)}</p>
          </div>
          <Button onClick={handleBuy} size="lg">
            Get Deal <ExternalLink className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
