"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Package, TrendingUp, Users, DollarSign, MousePointer, ArrowUpRight,
  ArrowDownRight, ExternalLink, Trash2, AlertTriangle
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { PRODUCTS, SITE_STATS, BLOG_POSTS } from "@/lib/demo-data";
import { formatNumber, formatPrice } from "@/lib/utils";
import { useState } from "react";

const STATS = [
  { label: "Total Products", value: PRODUCTS.length, icon: Package, change: "+12%", up: true, color: "#FF6B35" },
  { label: "Affiliate Clicks", value: SITE_STATS.affiliate_clicks, icon: MousePointer, change: "+23%", up: true, color: "#FF9F43" },
  { label: "Revenue Est.", value: 142680, icon: DollarSign, change: "+8%", up: true, color: "#00C853", prefix: "$" },
  { label: "Subscribers", value: SITE_STATS.subscribers, icon: Users, change: "+5.2%", up: true, color: "#6C63FF" },
];

export default function AdminDashboard() {
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white">Dashboard</h1>
          <p className="text-[#9CA3AF] mt-1">Welcome back. Here&apos;s what&apos;s happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          {!showClearConfirm ? (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-red-500/30 text-red-400 text-sm font-medium hover:bg-red-500/10 transition-all"
            >
              <Trash2 className="w-4 h-4" /> Clear Demo Data
            </button>
          ) : (
            <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-xl">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              <span className="text-sm text-red-400 font-medium">Are you sure?</span>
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
            className="glass-card rounded-2xl p-5"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}18`, border: `1px solid ${stat.color}25` }}>
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-semibold ${stat.up ? "text-[#00C853]" : "text-red-400"}`}>
                {stat.up ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                {stat.change}
              </div>
            </div>
            <p className="text-2xl font-black text-white mb-0.5">
              {stat.prefix || ""}{formatNumber(stat.value)}
            </p>
            <p className="text-sm text-[#9CA3AF]">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-white">Top Products</h2>
            <Link href="/admin/products" className="text-sm text-[#FF6B35] hover:text-[#FF9F43] flex items-center gap-1">
              View all <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {PRODUCTS.slice(0, 6).map((product, i) => (
              <div key={product.id} className="flex items-center gap-3 p-3 bg-[#141414] rounded-xl">
                <span className="text-sm font-bold text-[#9CA3AF] w-5">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{product.name}</p>
                  <p className="text-xs text-[#9CA3AF]">{product.category} • {product.review_count.toLocaleString()} reviews</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-white">{formatPrice(product.price)}</p>
                  {product.discount > 0 && <Badge variant="success" size="sm">-{product.discount}%</Badge>}
                </div>
                <TrendingUp className="w-4 h-4 text-[#00C853] shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* Recent Blog Posts */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-white">Blog Posts</h2>
            <Link href="/admin/blog" className="text-sm text-[#FF6B35] hover:text-[#FF9F43] flex items-center gap-1">
              Manage <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {BLOG_POSTS.map((post) => (
              <div key={post.id} className="flex items-center gap-3 p-3 bg-[#141414] rounded-xl">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{post.title}</p>
                  <p className="text-xs text-[#9CA3AF]">{post.author.name} • {post.read_time}min read</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant={post.published ? "success" : "warning"} size="sm">
                    {post.published ? "Live" : "Draft"}
                  </Badge>
                </div>
              </div>
            ))}
            <button className="w-full mt-2 p-3 border border-dashed border-[rgba(255,255,255,0.1)] rounded-xl text-sm text-[#9CA3AF] hover:text-white hover:border-[rgba(255,107,53,0.3)] transition-all">
              + Write new post
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Add Product", href: "/admin/products", icon: Package, color: "#FF6B35" },
          { label: "View Analytics", href: "/admin/analytics", icon: TrendingUp, color: "#FF9F43" },
          { label: "Manage Users", href: "/admin/users", icon: Users, color: "#6C63FF" },
          { label: "Newsletter", href: "/admin/newsletter", icon: Users, color: "#00C853" },
        ].map((action) => (
          <Link
            key={action.label}
            href={action.href}
            className="flex flex-col items-center gap-2 p-4 glass-card rounded-xl hover:border-[rgba(255,107,53,0.3)] transition-all group"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${action.color}18`, border: `1px solid ${action.color}25` }}>
              <action.icon className="w-5 h-5" style={{ color: action.color }} />
            </div>
            <span className="text-xs font-semibold text-[#9CA3AF] group-hover:text-white transition-colors text-center">{action.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
