"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Plus, Search, Edit2, Trash2, Eye, TrendingUp, Star, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { PRODUCTS } from "@/lib/demo-data";
import { formatPrice } from "@/lib/utils";
import { Product } from "@/types";

export default function AdminProductsPage() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);

  const filtered = PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-white">Products</h1>
          <p className="text-[#9CA3AF] mt-1">{PRODUCTS.length} products total</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="md">
            <ExternalLink className="w-4 h-4" /> Import CSV
          </Button>
          <Button size="md" onClick={() => setShowForm(true)} icon={<Plus className="w-4 h-4" />}>
            Add Product
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <Input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          icon={<Search className="w-4 h-4" />}
        />
      </div>

      {/* Product Table */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.06)]">
                {["Product", "Category", "Price", "Discount", "Rating", "Status", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-4 text-left text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(255,255,255,0.04)]">
              {filtered.map((product) => (
                <tr key={product.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[#141414] shrink-0">
                        <Image src={product.image} alt={product.name} fill className="object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate max-w-[200px]">{product.name}</p>
                        <p className="text-xs text-[#9CA3AF] truncate max-w-[200px]">{product.short_description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="default" size="sm">{product.category}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm font-bold text-white">{formatPrice(product.price)}</p>
                      {product.original_price > product.price && (
                        <p className="text-xs text-[#9CA3AF] line-through">{formatPrice(product.original_price)}</p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {product.discount > 0 ? (
                      <Badge variant="success" size="sm">-{product.discount}%</Badge>
                    ) : (
                      <span className="text-xs text-[#9CA3AF]">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-[#FF9F43] fill-[#FF9F43]" />
                      <span className="text-sm font-semibold text-white">{product.rating}</span>
                      <span className="text-xs text-[#9CA3AF]">({product.review_count.toLocaleString()})</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {product.featured && <Badge variant="warning" size="sm">Featured</Badge>}
                      {product.trending && (
                        <Badge variant="primary" size="sm">
                          <TrendingUp className="w-3 h-3" /> Hot
                        </Badge>
                      )}
                      {!product.featured && !product.trending && (
                        <Badge variant="success" size="sm">Live</Badge>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => window.open(`/products/${product.slug}`, "_blank")}
                        className="p-1.5 text-[#9CA3AF] hover:text-white hover:bg-white/10 rounded-lg transition-all"
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => { setEditProduct(product); setShowForm(true); }}
                        className="p-1.5 text-[#9CA3AF] hover:text-white hover:bg-white/10 rounded-lg transition-all"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        className="p-1.5 text-[#9CA3AF] hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Product Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => { setShowForm(false); setEditProduct(null); }}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-[#0F0F0F] border border-[rgba(255,255,255,0.08)] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-[rgba(255,255,255,0.06)]">
                <h2 className="text-xl font-bold text-white">
                  {editProduct ? "Edit Product" : "Add New Product"}
                </h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Product Name" placeholder="e.g. AirPods Pro" defaultValue={editProduct?.name} />
                  <Input label="Category" placeholder="Tech, Gaming, etc." defaultValue={editProduct?.category} />
                </div>
                <Input label="Short Description" placeholder="One-line hook description" defaultValue={editProduct?.short_description} />
                <Input label="Affiliate URL" placeholder="https://amazon.com/..." defaultValue={editProduct?.affiliate_url} />
                <div className="grid grid-cols-3 gap-4">
                  <Input label="Sale Price ($)" type="number" placeholder="0.00" defaultValue={editProduct?.price.toString()} />
                  <Input label="Original Price ($)" type="number" placeholder="0.00" defaultValue={editProduct?.original_price.toString()} />
                  <Input label="Discount (%)" type="number" placeholder="0" defaultValue={editProduct?.discount.toString()} />
                </div>
                <Input label="Image URL" placeholder="https://..." defaultValue={editProduct?.image} />
                <div className="flex items-center gap-6">
                  {[
                    { id: "featured", label: "Featured" },
                    { id: "trending", label: "Trending" },
                    { id: "published", label: "Published" },
                  ].map((toggle) => (
                    <label key={toggle.id} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="accent-[#FF6B35] w-4 h-4" defaultChecked={editProduct?.[toggle.id as keyof typeof editProduct] as boolean} />
                      <span className="text-sm text-[#9CA3AF]">{toggle.label}</span>
                    </label>
                  ))}
                </div>
                <div className="flex gap-3 pt-2">
                  <Button className="flex-1" onClick={() => { setShowForm(false); setEditProduct(null); }}>
                    {editProduct ? "Save Changes" : "Create Product"}
                  </Button>
                  <Button variant="ghost" onClick={() => { setShowForm(false); setEditProduct(null); }}>Cancel</Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
