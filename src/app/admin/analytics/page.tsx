"use client";
import { motion } from "framer-motion";
import { TrendingUp, MousePointer, DollarSign, Users, Package, ArrowUpRight } from "lucide-react";
import { PRODUCTS, SITE_STATS } from "@/lib/demo-data";
import { formatNumber, formatPrice } from "@/lib/utils";

const MOCK_CLICKS = [
  { product: "Apple AirPods Pro 2", clicks: 8472, revenue_est: 1608, ctr: 12.4 },
  { product: "Sony WH-1000XM5", clicks: 6231, revenue_est: 1870, ctr: 9.8 },
  { product: "Logitech MX Master 3S", clicks: 5891, revenue_est: 471, ctr: 8.2 },
  { product: "Apple Watch Ultra 2", clicks: 4102, revenue_est: 2461, ctr: 6.1 },
  { product: "DJI Mini 4 Pro", clicks: 3847, revenue_est: 2308, ctr: 5.7 },
];

const MONTHLY_DATA = [40, 65, 45, 80, 55, 90, 70, 95, 75, 100, 85, 110];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function AdminAnalyticsPage() {
  const maxVal = Math.max(...MONTHLY_DATA);
  const maxCtr = Math.max(...MOCK_CLICKS.map((c) => c.ctr));

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-[#0A0A0A]">Analytics</h1>
        <p className="text-[#6B7280] mt-1">Affiliate performance and traffic insights</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Clicks", value: SITE_STATS.affiliate_clicks, icon: MousePointer, color: "#FF6B35", bg: "#FF6B3510" },
          { label: "Est. Revenue", value: 142680, icon: DollarSign, color: "#16A34A", bg: "#16A34A10", prefix: "$" },
          { label: "Subscribers", value: SITE_STATS.subscribers, icon: Users, color: "#6C63FF", bg: "#6C63FF10" },
          { label: "Products Live", value: PRODUCTS.filter((p) => p.published).length, icon: Package, color: "#FF9F43", bg: "#FF9F4310" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl p-5 border border-black/6 shadow-sm"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: stat.bg, border: `1px solid ${stat.color}22` }}>
                <stat.icon style={{ width: 18, height: 18, color: stat.color }} />
              </div>
              <div className="flex items-center gap-1 text-xs font-semibold text-[#16A34A]">
                <ArrowUpRight className="w-3 h-3" /> 18%
              </div>
            </div>
            <p className="text-2xl font-black text-[#0A0A0A]">{stat.prefix || ""}{formatNumber(stat.value)}</p>
            <p className="text-sm text-[#6B7280] mt-0.5">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Monthly Bar Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-black/6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-[#0A0A0A]">Affiliate Clicks</h2>
              <p className="text-xs text-[#6B7280] mt-0.5">Last 12 months</p>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-[#16A34A] font-semibold bg-[#16A34A]/8 px-3 py-1.5 rounded-lg border border-[#16A34A]/15">
              <TrendingUp className="w-4 h-4" /> +23% YoY
            </div>
          </div>
          <div className="flex items-end gap-2 h-48">
            {MONTHLY_DATA.map((val, i) => {
              const height = (val / maxVal) * 100;
              const isLast = i === MONTHLY_DATA.length - 1;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                  <div
                    className={`w-full rounded-t-lg transition-all cursor-pointer relative group ${isLast ? "bg-gradient-to-t from-[#FF6B35] to-[#FF9F43]" : "bg-gradient-to-t from-[#FF6B35]/40 to-[#FF9F43]/40 hover:from-[#FF6B35] hover:to-[#FF9F43]"}`}
                    style={{ height: `${height}%` }}
                  >
                    <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-[#0A0A0A] text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-10">
                      {val}K clicks
                    </div>
                  </div>
                  <span className="text-[10px] text-[#9CA3AF] whitespace-nowrap">{MONTHS[i]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Performers */}
        <div className="bg-white rounded-2xl p-6 border border-black/6 shadow-sm">
          <h2 className="text-lg font-bold text-[#0A0A0A] mb-5">Top Performers</h2>
          <div className="space-y-4">
            {MOCK_CLICKS.map((item, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-xs font-semibold text-[#0A0A0A] truncate max-w-[150px]">{item.product}</p>
                  <span className="text-xs font-bold text-[#16A34A]">{item.ctr}%</span>
                </div>
                <div className="w-full h-2 bg-[#F3F2F0] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.ctr / maxCtr) * 100}%` }}
                    transition={{ delay: i * 0.1, duration: 0.8, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-[#FF6B35] to-[#FF9F43] rounded-full"
                  />
                </div>
                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-[10px] text-[#6B7280]">{formatNumber(item.clicks)} clicks</span>
                  <span className="text-[10px] text-[#6B7280]">~{formatPrice(item.revenue_est)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Revenue Breakdown */}
      <div className="mt-6 grid sm:grid-cols-3 gap-4">
        {[
          { label: "Amazon Associates", rev: 68420, pct: 48, color: "#FF9F43" },
          { label: "ShareASale", rev: 42310, pct: 30, color: "#6C63FF" },
          { label: "Impact Radius", rev: 31950, pct: 22, color: "#16A34A" },
        ].map((src, i) => (
          <motion.div
            key={src.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="bg-white rounded-2xl p-5 border border-black/6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-[#0A0A0A]">{src.label}</p>
              <span className="text-xs font-bold" style={{ color: src.color }}>{src.pct}%</span>
            </div>
            <p className="text-xl font-black text-[#0A0A0A] mb-3">${formatNumber(src.rev)}</p>
            <div className="w-full h-1.5 bg-[#F3F2F0] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${src.pct}%` }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{ background: src.color }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
