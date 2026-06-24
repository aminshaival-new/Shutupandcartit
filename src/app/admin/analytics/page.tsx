"use client";
import { motion } from "framer-motion";
import { TrendingUp, MousePointer, DollarSign, Users, Package, ArrowUpRight } from "lucide-react";
import { PRODUCTS, SITE_STATS } from "@/lib/demo-data";
import { formatNumber, formatPrice } from "@/lib/utils";

const MOCK_CLICKS = [
  { product: "Apple AirPods Pro 2", clicks: 8472, revenue_est: 1608, ctr: "12.4%" },
  { product: "Sony WH-1000XM5", clicks: 6231, revenue_est: 1870, ctr: "9.8%" },
  { product: "Logitech MX Master 3S", clicks: 5891, revenue_est: 471, ctr: "8.2%" },
  { product: "Apple Watch Ultra 2", clicks: 4102, revenue_est: 2461, ctr: "6.1%" },
  { product: "DJI Mini 4 Pro", clicks: 3847, revenue_est: 2308, ctr: "5.7%" },
];

const MONTHLY_DATA = [40, 65, 45, 80, 55, 90, 70, 95, 75, 100, 85, 110];

export default function AdminAnalyticsPage() {
  const maxVal = Math.max(...MONTHLY_DATA);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white">Analytics</h1>
        <p className="text-[#9CA3AF] mt-1">Affiliate performance and traffic insights</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Clicks", value: SITE_STATS.affiliate_clicks, icon: MousePointer, color: "#FF6B35" },
          { label: "Est. Revenue", value: 142680, icon: DollarSign, color: "#00C853", prefix: "$" },
          { label: "Subscribers", value: SITE_STATS.subscribers, icon: Users, color: "#6C63FF" },
          { label: "Products Live", value: PRODUCTS.filter((p) => p.published).length, icon: Package, color: "#FF9F43" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card rounded-2xl p-5"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}18`, border: `1px solid ${stat.color}25` }}>
                <stat.icon className="w-4.5 h-4.5" style={{ width: 18, height: 18, color: stat.color }} />
              </div>
              <div className="flex items-center gap-1 text-xs font-semibold text-[#00C853]">
                <ArrowUpRight className="w-3 h-3" /> 18%
              </div>
            </div>
            <p className="text-2xl font-black text-white">{stat.prefix || ""}{formatNumber(stat.value)}</p>
            <p className="text-sm text-[#9CA3AF] mt-0.5">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Monthly Chart */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white">Affiliate Clicks (12mo)</h2>
            <div className="flex items-center gap-1 text-sm text-[#00C853] font-semibold">
              <TrendingUp className="w-4 h-4" /> +23% YoY
            </div>
          </div>
          <div className="flex items-end gap-2 h-48">
            {MONTHLY_DATA.map((val, i) => {
              const height = (val / maxVal) * 100;
              const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-[#FF6B35] to-[#FF9F43] opacity-80 hover:opacity-100 transition-all cursor-pointer relative group"
                    style={{ height: `${height}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#0F0F0F] border border-[rgba(255,255,255,0.08)] text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {val}K
                    </div>
                  </div>
                  <span className="text-[10px] text-[#9CA3AF] whitespace-nowrap">{months[i]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Products */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-5">Top Performers</h2>
          <div className="space-y-4">
            {MOCK_CLICKS.map((item, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-xs font-medium text-white truncate max-w-[160px]">{item.product}</p>
                  <span className="text-xs font-bold text-[#00C853]">{item.ctr}</span>
                </div>
                <div className="w-full h-1.5 bg-[#141414] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: item.ctr }}
                    transition={{ delay: i * 0.1, duration: 0.8, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-[#FF6B35] to-[#FF9F43] rounded-full"
                  />
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[10px] text-[#9CA3AF]">{formatNumber(item.clicks)} clicks</span>
                  <span className="text-[10px] text-[#9CA3AF]">~{formatPrice(item.revenue_est)} est.</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
