"use client";
import { useMotionValue, useTransform, useSpring, useScroll, motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, TrendingUp, Shield, Star, Zap, Package } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PRODUCTS } from "@/lib/demo-data";

const HERO_PRODUCT = PRODUCTS.find((p) => p.featured) || PRODUCTS[0];

function Hero3DShowcase() {
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);

  const springCfg = { stiffness: 90, damping: 20, mass: 0.9 };
  const rotateY = useSpring(useTransform(rawX, [0, 1], [-18, 18]), springCfg);
  const rotateX = useSpring(useTransform(rawY, [0, 1], [10, -10]), springCfg);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width);
    rawY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    rawX.set(0.5);
    rawY.set(0.5);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center h-[560px] select-none"
      style={{ perspective: "1200px" }}
    >
      {/* Orange glow behind card */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-72 h-72 rounded-full bg-gradient-to-br from-[#FF6B35]/20 to-[#FF9F43]/10 blur-[90px]" />
      </div>

      {/* Satellite: Rating widget — top left */}
      <div className="absolute top-8 left-2 bg-white rounded-2xl p-3 depth-shadow z-20 animate-card-float-1 pointer-events-none">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-yellow-50 border border-yellow-100 flex items-center justify-center shrink-0">
            <Star fill="currentColor" className="text-yellow-500" style={{ width: 15, height: 15 }} />
          </div>
          <div>
            <p className="text-xs font-black text-[#0A0A0A] leading-tight">4.9 / 5.0</p>
            <p className="text-[10px] text-[#6B7280] leading-tight">12,847 reviews</p>
          </div>
        </div>
      </div>

      {/* Satellite: Flash deal — bottom right */}
      <div className="absolute bottom-14 right-0 bg-white rounded-2xl p-3 depth-shadow z-20 animate-card-float-2 pointer-events-none">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0">
            <Zap className="text-[#FF6B35]" style={{ width: 15, height: 15 }} />
          </div>
          <div>
            <p className="text-xs font-bold text-[#0A0A0A] leading-tight">Flash Deal</p>
            <p className="text-[10px] text-[#FF6B35] font-semibold leading-tight">Ends in 2h 34m</p>
          </div>
        </div>
      </div>

      {/* Satellite: Products count — mid left */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 bg-white rounded-2xl px-3 py-2.5 depth-shadow z-20 animate-card-float-3 pointer-events-none">
        <div className="flex items-center gap-1.5 mb-0.5">
          <Package className="text-[#FF6B35]" style={{ width: 13, height: 13 }} />
          <span className="text-xs font-black text-[#0A0A0A]">2,847</span>
        </div>
        <p className="text-[10px] text-[#6B7280]">products reviewed</p>
      </div>

      {/* Main 3D card */}
      <motion.div
        style={{ rotateX, rotateY }}
        className="relative z-10 w-[272px]"
      >
        <div className="rounded-3xl overflow-hidden depth-shadow-orange bg-white">
          <div className="relative h-[370px] bg-[#F3F2F0]">
            <Image
              src={HERO_PRODUCT.image}
              alt={HERO_PRODUCT.name}
              fill
              className="object-cover"
              priority
            />
            {/* Bottom gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

            {/* Discount badge */}
            {HERO_PRODUCT.discount > 0 && (
              <div className="absolute top-4 right-4 w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF6B35] to-[#FF9F43] flex flex-col items-center justify-center shadow-lg">
                <span className="text-white text-[10px] font-black leading-none">-{HERO_PRODUCT.discount}</span>
                <span className="text-white/75 text-[9px] leading-none mt-0.5">%OFF</span>
              </div>
            )}

            {/* Product info at bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <p className="text-[10px] font-bold text-[#FF9F43] uppercase tracking-[0.12em] mb-1.5">
                {HERO_PRODUCT.category}
              </p>
              <h3 className="text-[15px] font-bold text-white leading-snug mb-3 line-clamp-2">
                {HERO_PRODUCT.name}
              </h3>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-2xl font-black text-white">${HERO_PRODUCT.price}</span>
                  {HERO_PRODUCT.original_price > HERO_PRODUCT.price && (
                    <span className="text-xs text-white/45 line-through ml-2">
                      ${HERO_PRODUCT.original_price}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md rounded-xl px-2.5 py-1.5">
                  <Star fill="currentColor" className="text-yellow-400" style={{ width: 11, height: 11 }} />
                  <span className="text-xs font-bold text-white">{HERO_PRODUCT.rating}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function HeroSection() {
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 500], [0, -80]);
  const heroOpacity = useTransform(scrollY, [0, 360], [1, 0]);
  const showcaseY = useTransform(scrollY, [0, 500], [0, -30]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0 gradient-mesh pointer-events-none" />
      <div className="absolute -top-20 right-0 w-[700px] h-[700px] rounded-full bg-gradient-to-bl from-[#FF6B35]/7 to-transparent blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 -left-20 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#FF9F43]/5 to-transparent blur-[110px] pointer-events-none" />

      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.07) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-6 items-center py-20 lg:py-24">

          {/* Left: Text content */}
          <motion.div style={{ y: textY, opacity: heroOpacity }}>
            {/* Pill badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(255,107,53,0.09)] border border-[rgba(255,107,53,0.2)] mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#FF6B35] animate-pulse" />
              <span className="text-sm font-semibold text-[#FF6B35]">2,847 products reviewed</span>
              <span className="text-[#9CA3AF]">·</span>
              <TrendingUp className="text-[#FF6B35]" style={{ width: 14, height: 14 }} />
              <span className="text-sm font-semibold text-[#FF6B35]">Live deals</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6 text-[#0A0A0A]"
            >
              Products So Good,{" "}
              <span className="block">
                You&apos;ll{" "}
                <span className="text-gradient">Shut Up</span>
              </span>
              <span className="block">And Cart It.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-lg sm:text-xl text-[#6B7280] leading-relaxed mb-10 max-w-xl"
            >
              We find internet-worthy products, test them obsessively, review them honestly, and bring you the best deals before everyone else.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <Link href="/products">
                <Button size="xl" icon={<ArrowRight style={{ width: 20, height: 20 }} />} iconPosition="right" className="w-full sm:w-auto">
                  Browse Products
                </Button>
              </Link>
              <Link href="/newsletter">
                <Button size="xl" variant="secondary" icon={<Sparkles style={{ width: 20, height: 20 }} />} className="w-full sm:w-auto">
                  Join Newsletter
                </Button>
              </Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap items-center gap-6"
            >
              {[
                { icon: Shield, label: "Honest Reviews", sub: "No paid placements" },
                { icon: TrendingUp, label: "148K+ Subscribers", sub: "Growing daily" },
                { icon: Sparkles, label: "Best Price", sub: "Tracked 24/7" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[rgba(255,107,53,0.08)] border border-[rgba(255,107,53,0.15)] flex items-center justify-center shrink-0">
                    <item.icon className="text-[#FF6B35]" style={{ width: 17, height: 17 }} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0A0A0A]">{item.label}</p>
                    <p className="text-xs text-[#6B7280]">{item.sub}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: 3D Product Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: showcaseY }}
            className="hidden lg:block"
          >
            <Hero3DShowcase />
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#FAFAF8] to-transparent pointer-events-none" />
    </section>
  );
}
