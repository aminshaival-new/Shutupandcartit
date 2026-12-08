"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Zap, Clock, Flame, TrendingUp, Tag, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { DEALS, PRODUCTS } from "@/lib/demo-data";
import { formatPrice } from "@/lib/utils";

function CountdownTimer({ expiresAt }: { expiresAt: string }) {
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const calc = () => {
      const diff = new Date(expiresAt).getTime() - Date.now();
      if (diff <= 0) return setTimeLeft({ h: 0, m: 0, s: 0 });
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTimeLeft({ h, m, s });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [expiresAt]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex items-center gap-1.5">
      <Clock className="w-4 h-4 text-[#FF6B35]" />
      <div className="flex items-center gap-1 font-mono">
        <span className="bg-[#141414] text-white px-2 py-1 rounded-lg text-sm font-bold">{pad(timeLeft.h)}</span>
        <span className="text-[#9CA3AF] font-bold">:</span>
        <span className="bg-[#141414] text-white px-2 py-1 rounded-lg text-sm font-bold">{pad(timeLeft.m)}</span>
        <span className="text-[#9CA3AF] font-bold">:</span>
        <span className="bg-[#141414] text-white px-2 py-1 rounded-lg text-sm font-bold">{pad(timeLeft.s)}</span>
      </div>
    </div>
  );
}

const DEAL_SECTIONS = [
  { id: "flash", label: "Flash Deals", icon: Zap, color: "#FF6B35", description: "Expires in hours" },
  { id: "today", label: "Today's Deals", icon: Flame, color: "#FF9F43", description: "Valid for 24 hours" },
  { id: "limited", label: "Limited Offers", icon: Tag, color: "#6C63FF", description: "While stocks last" },
  { id: "trending", label: "Trending Discounts", icon: TrendingUp, color: "#00C853", description: "Popular right now" },
];

export default function DealsPage() {
  const [activeSection, setActiveSection] = useState("all");

  const allDeals = DEALS;
  const filteredDeals = activeSection === "all" ? allDeals : allDeals.filter((d) => d.deal_type === activeSection);

  return (
    <div className="min-h-screen bg-[#050505] pt-16">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[rgba(255,107,53,0.08)] to-transparent border-b border-[rgba(255,255,255,0.06)]">
        <div className="absolute inset-0 gradient-mesh" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(255,107,53,0.15)] border border-[rgba(255,107,53,0.3)] mb-5">
              <Zap className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-sm font-semibold text-[#FF6B35]">Live Deals Engine</span>
              <span className="w-2 h-2 rounded-full bg-[#FF6B35] animate-pulse" />
            </div>
            <h1 className="text-5xl sm:text-6xl font-black text-white mb-4">
              Deal Central 🔥
            </h1>
            <p className="text-xl text-[#9CA3AF] max-w-2xl mx-auto">
              Flash deals, daily drops, and limited-time offers—all in one place. Move fast or miss out.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Deal Type Filters */}
        <div className="flex gap-3 overflow-x-auto pb-2 mb-10">
          <button
            onClick={() => setActiveSection("all")}
            className={`shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
              activeSection === "all"
                ? "bg-gradient-to-r from-[#FF6B35] to-[#FF9F43] border-transparent text-white"
                : "bg-[#0F0F0F] border-[rgba(255,255,255,0.08)] text-[#9CA3AF] hover:text-white"
            }`}
          >
            All Deals ({allDeals.length})
          </button>
          {DEAL_SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
                activeSection === section.id
                  ? "border-transparent text-white"
                  : "bg-[#0F0F0F] border-[rgba(255,255,255,0.08)] text-[#9CA3AF] hover:text-white"
              }`}
              style={activeSection === section.id ? { background: `linear-gradient(135deg, ${section.color}40, ${section.color}20)`, borderColor: `${section.color}50`, color: section.color } : {}}
            >
              <section.icon className="w-4 h-4" />
              {section.label}
            </button>
          ))}
        </div>

        {/* Deals Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDeals.map((deal, i) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass-card rounded-2xl overflow-hidden group"
            >
              {/* Deal Image */}
              <div className="relative h-52 overflow-hidden bg-[#141414]">
                <Image
                  src={deal.product.image}
                  alt={deal.product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                {/* Deal Badges */}
                <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                  <Badge
                    variant={deal.deal_type === "flash" ? "danger" : deal.deal_type === "today" ? "warning" : deal.deal_type === "limited" ? "outline" : "success"}
                    size="md"
                  >
                    {deal.badge_text}
                  </Badge>
                  <Badge variant="success" size="md">-{deal.product.discount}% OFF</Badge>
                </div>

                {/* Countdown */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <CountdownTimer expiresAt={deal.expires_at} />
                  <span className="text-xs text-[#9CA3AF]">expires</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-xs text-[#FF6B35] font-semibold uppercase tracking-wide mb-1.5">{deal.product.category}</p>
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-[#FF9F43] transition-colors line-clamp-2">
                  {deal.product.name}
                </h3>
                <p className="text-sm text-[#9CA3AF] line-clamp-2 mb-4">{deal.product.short_description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-white">{formatPrice(deal.product.price)}</span>
                    {deal.product.original_price > deal.product.price && (
                      <span className="text-sm text-[#9CA3AF] line-through">{formatPrice(deal.product.original_price)}</span>
                    )}
                  </div>
                  <Button
                    size="sm"
                    icon={<ExternalLink className="w-3.5 h-3.5" />}
                    iconPosition="right"
                    onClick={() => window.open(deal.product.affiliate_url, "_blank", "noopener,noreferrer")}
                  >
                    Grab Deal
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* More Products On Sale */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Tag className="w-6 h-6 text-[#FF6B35]" /> More Products On Sale
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRODUCTS.filter((p) => p.discount >= 20)
              .slice(0, 8)
              .map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="glass-card rounded-xl p-4 flex gap-3 group cursor-pointer hover:border-[rgba(255,107,53,0.3)] transition-all"
                  onClick={() => window.open(product.affiliate_url, "_blank", "noopener,noreferrer")}
                >
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-[#141414] shrink-0">
                    <Image src={product.image} alt={product.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#FF6B35] font-medium mb-0.5">{product.category}</p>
                    <h4 className="text-sm font-bold text-white line-clamp-2 group-hover:text-[#FF9F43] transition-colors mb-1">
                      {product.name}
                    </h4>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{formatPrice(product.price)}</span>
                      <Badge variant="success" size="sm">-{product.discount}%</Badge>
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
