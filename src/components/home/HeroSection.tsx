"use client";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, TrendingUp, Shield } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PRODUCTS } from "@/lib/demo-data";

const FLOATING_PRODUCTS = PRODUCTS.filter((p) => p.featured).slice(0, 6);

function FloatingProductCard({ product, style }: { product: (typeof PRODUCTS)[0]; style: React.CSSProperties & { animationDelay?: string } }) {
  return (
    <motion.div
      animate={{ y: [0, -14, 0] }}
      transition={{
        duration: 5 + Math.random() * 3,
        repeat: Infinity,
        ease: "easeInOut",
        delay: Math.random() * 3,
      }}
      className="glass-card rounded-2xl p-3 w-48 shrink-0 pointer-events-none select-none"
      style={style}
    >
      <div className="relative h-28 rounded-xl overflow-hidden mb-3 bg-[#141414]">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
        {product.discount > 0 && (
          <div className="absolute top-2 right-2 bg-[#00C853] text-white text-xs font-bold px-1.5 py-0.5 rounded-md">
            -{product.discount}%
          </div>
        )}
      </div>
      <p className="text-xs text-[#FF6B35] font-medium mb-0.5">{product.category}</p>
      <p className="text-xs font-semibold text-white line-clamp-2 leading-tight mb-2">{product.name}</p>
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-white">${product.price}</span>
        <div className="flex items-center gap-0.5">
          <span className="text-yellow-400 text-xs">★</span>
          <span className="text-xs text-[#9CA3AF]">{product.rating}</span>
        </div>
      </div>
    </motion.div>
  );
}

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const glowX = useTransform(mouseX, [0, 1], ["-20%", "120%"]);
  const glowY = useTransform(mouseY, [0, 1], ["-20%", "120%"]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width);
      mouseY.set((e.clientY - rect.top) / rect.height);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Animated background */}
      <div className="absolute inset-0 gradient-mesh" />

      {/* Mouse-reactive glow */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          left: glowX,
          top: glowY,
          x: "-50%",
          y: "-50%",
          background: "radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16 lg:py-20">
          {/* Left Content */}
          <div>
            {/* Pill badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(255,107,53,0.12)] border border-[rgba(255,107,53,0.25)] mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#FF6B35] animate-pulse" />
              <span className="text-sm font-semibold text-[#FF9F43]">
                <span className="text-white">2,847</span> products reviewed •&nbsp;
              </span>
              <TrendingUp className="w-3.5 h-3.5 text-[#FF6B35]" />
              <span className="text-sm font-semibold text-[#FF6B35]">Live deals active</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6"
            >
              Products So Good,{" "}
              <span className="block">
                You&apos;ll{" "}
                <span className="relative">
                  <span className="text-gradient">Shut Up</span>
                </span>{" "}
              </span>
              <span className="block text-white">And Cart It.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-lg sm:text-xl text-[#9CA3AF] leading-relaxed mb-10 max-w-xl"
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
                <Button size="xl" icon={<ArrowRight className="w-5 h-5" />} iconPosition="right" className="w-full sm:w-auto">
                  Browse Products
                </Button>
              </Link>
              <Link href="/newsletter">
                <Button size="xl" variant="secondary" icon={<Sparkles className="w-5 h-5" />} className="w-full sm:w-auto">
                  Join Newsletter
                </Button>
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8"
            >
              {[
                { icon: Shield, label: "Honest Reviews", sub: "No paid placements" },
                { icon: TrendingUp, label: "148K+ Subscribers", sub: "Growing daily" },
                { icon: Sparkles, label: "Best Price Found", sub: "Price tracked 24/7" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[rgba(255,107,53,0.1)] border border-[rgba(255,107,53,0.2)] flex items-center justify-center shrink-0">
                    <item.icon className="w-4.5 h-4.5 text-[#FF6B35]" style={{ width: 18, height: 18 }} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.label}</p>
                    <p className="text-xs text-[#9CA3AF]">{item.sub}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Floating Product Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[520px] hidden lg:block"
          >
            {/* Glow behind cards */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#FF6B35]/10 blur-[80px] pointer-events-none" />

            {/* Floating cards in a scattered layout */}
            {FLOATING_PRODUCTS.map((product, i) => (
              <motion.div
                key={product.id}
                animate={{ y: [0, i % 2 === 0 ? -14 : 14, 0] }}
                transition={{
                  duration: 4 + i * 0.7,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.5,
                }}
                className="absolute glass-card rounded-2xl p-3 w-44 select-none"
                style={{
                  top: `${[5, 30, 55, 15, 45, 68][i] || 30}%`,
                  left: `${[5, 45, 10, 60, 50, 35][i] || 20}%`,
                  zIndex: [3, 4, 2, 5, 3, 2][i] || 2,
                }}
              >
                <div className="relative h-24 rounded-xl overflow-hidden mb-2 bg-[#141414]">
                  <Image src={product.image} alt={product.name} fill className="object-cover" />
                  {product.discount > 0 && (
                    <span className="absolute top-1.5 right-1.5 bg-[#00C853] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                      -{product.discount}%
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-[#FF6B35] font-semibold mb-0.5 uppercase tracking-wide">{product.category}</p>
                <p className="text-xs font-semibold text-white line-clamp-2 leading-tight mb-1.5">{product.name}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white">${product.price}</span>
                  <div className="flex items-center gap-0.5">
                    <span className="text-yellow-400 text-xs">★</span>
                    <span className="text-[10px] text-[#9CA3AF]">{product.rating}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
    </section>
  );
}
