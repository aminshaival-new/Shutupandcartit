"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Package, Tag, DollarSign, Users, MousePointer } from "lucide-react";
import { SITE_STATS } from "@/lib/demo-data";
import { formatNumber } from "@/lib/utils";

function useCountUp(target: number, duration: number = 2000, active: boolean = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const start = Date.now();
    const step = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, active]);

  return count;
}

interface StatCardProps {
  icon: React.ElementType;
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  color: string;
  delay: number;
  active: boolean;
}

function StatCard({ icon: Icon, value, label, prefix = "", suffix = "", color, delay, active }: StatCardProps) {
  const count = useCountUp(value, 2200, active);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="glass-card rounded-2xl p-6 text-center group hover:border-[rgba(255,107,53,0.2)] transition-all duration-300 hover:-translate-y-1"
    >
      <div
        className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center"
        style={{ backgroundColor: `${color}15`, border: `1px solid ${color}25` }}
      >
        <Icon className="w-7 h-7" style={{ color }} />
      </div>
      <div className="text-3xl font-black text-[#0A0A0A] mb-1">
        {prefix}{formatNumber(count)}{suffix}
      </div>
      <p className="text-sm text-[#6B7280] font-medium">{label}</p>
    </motion.div>
  );
}

export function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const stats = [
    { icon: Package, value: SITE_STATS.products_reviewed, label: "Products Reviewed", color: "#FF6B35", delay: 0 },
    { icon: Tag, value: SITE_STATS.deals_published, label: "Deals Published", color: "#FF9F43", delay: 0.1 },
    { icon: DollarSign, value: SITE_STATS.money_saved, label: "Money Saved", prefix: "$", color: "#00C853", delay: 0.2 },
    { icon: Users, value: SITE_STATS.subscribers, label: "Newsletter Subscribers", color: "#6C63FF", delay: 0.3 },
    { icon: MousePointer, value: SITE_STATS.affiliate_clicks, label: "Affiliate Clicks", color: "#FF6B9D", delay: 0.4 },
  ];

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <span className="text-sm font-semibold text-[#FF6B35] uppercase tracking-widest mb-3 block">Why Trust Us</span>
        <h2 className="text-4xl font-black text-[#0A0A0A]">
          The Numbers Don&apos;t{" "}
          <span className="text-gradient">Lie</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} active={isInView} />
        ))}
      </div>
    </section>
  );
}
