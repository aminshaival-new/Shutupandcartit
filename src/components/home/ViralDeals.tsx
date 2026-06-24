"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Clock, Zap, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { DEALS } from "@/lib/demo-data";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";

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

  return (
    <div className="flex items-center gap-2">
      <Clock className="w-3.5 h-3.5 text-[#FF6B35]" />
      <div className="flex items-center gap-1">
        {[timeLeft.h, timeLeft.m, timeLeft.s].map((v, i) => (
          <span key={i}>
            <span className="font-mono font-bold text-white bg-[#141414] px-1.5 py-0.5 rounded text-xs">
              {String(v).padStart(2, "0")}
            </span>
            {i < 2 && <span className="text-[#9CA3AF] font-bold mx-0.5">:</span>}
          </span>
        ))}
      </div>
      <span className="text-xs text-[#9CA3AF]">left</span>
    </div>
  );
}

export function ViralDeals() {
  const topDeal = DEALS[0];
  const otherDeals = DEALS.slice(1, 4);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-[#FF6B35]" />
            <span className="text-sm font-semibold text-[#FF6B35] uppercase tracking-widest">Viral Deals</span>
          </div>
          <h2 className="text-4xl font-black text-white">
            Hot Deals Going{" "}
            <span className="text-gradient">Fast</span>
          </h2>
          <p className="text-[#9CA3AF] mt-1">Limited-time offers. Once they're gone, they're gone.</p>
        </div>
        <Link href="/deals" className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF6B35] hover:text-[#FF9F43] transition-colors group whitespace-nowrap">
          See all deals <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Hero Deal */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2 glass-card rounded-2xl overflow-hidden group animated-border"
        >
          <div className="relative h-72 overflow-hidden">
            <Image
              src={topDeal.product.image}
              alt={topDeal.product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

            <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
              <Badge variant="danger" size="md">
                <Zap className="w-3.5 h-3.5" /> {topDeal.badge_text}
              </Badge>
              <Badge variant="success" size="md">-{topDeal.product.discount}% OFF</Badge>
            </div>

            <div className="absolute bottom-4 left-4 right-4">
              <CountdownTimer expiresAt={topDeal.expires_at} />
            </div>
          </div>

          <div className="p-6">
            <p className="text-xs text-[#FF6B35] font-semibold uppercase tracking-wide mb-1">{topDeal.product.category}</p>
            <h3 className="text-2xl font-bold text-white mb-2">{topDeal.product.name}</h3>
            <p className="text-[#9CA3AF] text-sm mb-4 line-clamp-2">{topDeal.product.short_description}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black text-white">{formatPrice(topDeal.product.price)}</span>
                <span className="text-lg text-[#9CA3AF] line-through">{formatPrice(topDeal.product.original_price)}</span>
                <Badge variant="success">Save {formatPrice(topDeal.product.original_price - topDeal.product.price)}</Badge>
              </div>
              <Button
                size="lg"
                icon={<ExternalLink className="w-4 h-4" />}
                iconPosition="right"
                onClick={() => window.open(topDeal.product.affiliate_url, "_blank", "noopener,noreferrer")}
              >
                Get This Deal
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Side Deals */}
        <div className="flex flex-col gap-4">
          {otherDeals.map((deal, i) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-4 group cursor-pointer hover:border-[rgba(255,107,53,0.3)] transition-all duration-200"
              onClick={() => window.open(deal.product.affiliate_url, "_blank", "noopener,noreferrer")}
            >
              <div className="flex gap-4">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#141414] shrink-0">
                  <Image src={deal.product.image} alt={deal.product.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <Badge variant={deal.deal_type === "flash" ? "danger" : deal.deal_type === "today" ? "warning" : "primary"} size="sm">
                      {deal.badge_text}
                    </Badge>
                    <Badge variant="success" size="sm">-{deal.product.discount}%</Badge>
                  </div>
                  <h4 className="text-sm font-bold text-white line-clamp-2 mb-2 group-hover:text-[#FF9F43] transition-colors">
                    {deal.product.name}
                  </h4>
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-bold text-white">{formatPrice(deal.product.price)}</span>
                      <span className="text-xs text-[#9CA3AF] line-through">{formatPrice(deal.product.original_price)}</span>
                    </div>
                  </div>
                  <CountdownTimer expiresAt={deal.expires_at} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
