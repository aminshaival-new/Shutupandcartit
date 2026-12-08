"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Package, TrendingUp, Users, DollarSign, MousePointer, ArrowUpRight,
  ArrowDownRight, ExternalLink, Trash2, AlertTriangle, Zap, BarChart3, Mail
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { PRODUCTS, SITE_STATS, BLOG_POSTS } from "@/lib/demo-data";
import { formatNumber, formatPrice } from "@/lib/utils";
import { useState } from "react";

const STATS = [
  { label: "Total Products", value: PRODUCTS.length, icon: Package, change: "+12%", up: true, color: "#FF6B35", bg: "#FF6B3510" },
  { label: "Affiliate Clicks", value: SITE_STATS.affiliate_clicks, icon: MousePointer, change: "+23%", up: true, color: "#FF9F43", bg: "#FF9F4310" },
  { label: "Revenue Est.", value: 142680, icon: DollarSign, change: "+8%", up: true, color: "#16A34A", bg: "#16A34A10", prefix: "$" },
  { label: "Subscribers", value: SITE_STATS.subscribers, icon: Users, change: "+5.2%", up: true, color: "#6C63FF", bg: "#6C63FF10" },
];

export default function AdminDashboard() {
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-[#0A0A0A]">Dashboard</h1>
          <p className="text-[#6B7280] mt-1">Welcome back. Here&apos;s what&apos;s happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          {!showClearConfirm ? (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-red-200 text-red-500 text-sm font-medium hover:bg-red-50 transition-all"
            >
              <Trash2 className="w-4 h-4" /> Clear Demo Data
            </button>
          ) : (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              <span className="text-sm text-red-600 font-medium">Are you sure?</span>
              <Button size="sm" variant="danger" onClick={() => { setShowClearConfirm(false); alert("Demo: In production, this would clear all seeded data."); }}>
                Yes, Clear
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setShowClearConfirm(false)}>Cancel</Button>
            </div>
          )}
          <Link href="/admin/products">
            <Button size="md" icon={<Package className="w-4 h-4" />}>Add Product</Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl p-5 border border-black/6 shadow-sm"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: stat.bg, border: `1px solid ${stat.color}22` }}>
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-semibold ${stat.up ? "text-[#16A34A]" : "text-red-500"}`}>
                {stat.up ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                {stat.change}
              </div>
            </div>
            <p className="text-2xl font-black text-[#0A0A0A] mb-0.5">
              {stat.prefix || ""}{formatNumber(stat.value)}
            </p>
            <p className="text-sm text-[#6B7280]">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white rounded-2xl p-6 border border-black/6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-[#0A0A0A]">Top Products</h2>
            <Link href="/admin/products" className="text-sm text-[#FF6B35] hover:text-[#FF9F43] flex items-center gap-1 font-medium">
              View all <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-2">
            {PRODUCTS.slice(0, 6).map((product, i) => (
              <div key={product.id} className="flex items-center gap-3 p-3 bg-[#F9F8F6] rounded-xl hover:bg-[#F3F2F0] transition-colors">
                <span className="text-sm font-bold text-[#9CA3AF] w-5 shrink-0">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#0A0A0A] truncate">{product.name}</p>
                  <p className="text-xs text-[#6B7280]">{product.category} · {product.review_count.toLocaleString()} reviews</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-[#0A0A0A]">{formatPrice(product.price)}</p>
                  {product.discount > 0 && <Badge variant="success" size="sm">-{product.discount}%</Badge>}
                </div>
                <TrendingUp className="w-4 h-4 text-[#16A34A] shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* Recent Blog Posts */}
        <div className="bg-white rounded-2xl p-6 border border-black/6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-[#0A0A0A]">Blog Posts</h2>
            <Link href="/admin/blog" className="text-sm text-[#FF6B35] hover:text-[#FF9F43] flex items-center gap-1 font-medium">
              Manage <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-2">
            {BLOG_POSTS.map((post) => (
              <div key={post.id} className="flex items-center gap-3 p-3 bg-[#F9F8F6] rounded-xl hover:bg-[#F3F2F0] transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#0A0A0A] truncate">{post.title}</p>
                  <p className="text-xs text-[#6B7280]">{post.author.name} · {post.read_time}min read</p>
                </div>
                <div className="shrink-0">
                  <Badge variant={post.published ? "success" : "warning"} size="sm">
                    {post.published ? "Live" : "Draft"}
                  </Badge>
                </div>
              </div>
            ))}
            <button className="w-full mt-1 p-3 border border-dashed border-black/12 rounded-xl text-sm text-[#6B7280] hover:text-[#FF6B35] hover:border-[rgba(255,107,53,0.3)] transition-all">
              + Write new post
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Add Product", href: "/admin/products", icon: Package, color: "#FF6B35", bg: "#FF6B3510" },
          { label: "View Analytics", href: "/admin/analytics", icon: BarChart3, color: "#FF9F43", bg: "#FF9F4310" },
          { label: "Manage Users", href: "/admin/users", icon: Users, color: "#6C63FF", bg: "#6C63FF10" },
          { label: "Newsletter", href: "/admin/newsletter", icon: Mail, color: "#16A34A", bg: "#16A34A10" },
        ].map((action) => (
          <Link
            key={action.label}
            href={action.href}
            className="flex flex-col items-center gap-3 p-5 bg-white rounded-2xl border border-black/6 hover:border-[rgba(255,107,53,0.25)] hover:shadow-md transition-all group shadow-sm"
          >
            <div className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110" style={{ background: action.bg, border: `1px solid ${action.color}22` }}>
              <action.icon className="w-5 h-5" style={{ color: action.color }} />
            </div>
            <span className="text-xs font-semibold text-[#6B7280] group-hover:text-[#0A0A0A] transition-colors text-center">{action.label}</span>
          </Link>
        ))}
      </div>

      {/* Activity Notice */}
      <div className="mt-6 p-4 bg-gradient-to-r from-[rgba(255,107,53,0.06)] to-[rgba(255,159,67,0.04)] rounded-2xl border border-[rgba(255,107,53,0.12)] flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF6B35] to-[#FF9F43] flex items-center justify-center shrink-0">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-[#0A0A0A]">Connected to demo data</p>
          <p className="text-xs text-[#6B7280]">Connect Supabase to manage real products, users, and analytics.</p>
        </div>
        <Link href="/admin/settings">
          <Button size="sm" variant="outline">Configure</Button>
        </Link>
      </div>
    </div>
  );
}
