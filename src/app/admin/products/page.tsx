"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Plus, Search, Edit2, Trash2, Eye, TrendingUp, Star, ExternalLink, X } from "lucide-react";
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

  const closeForm = () => { setShowForm(false); setEditProduct(null); };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-[#0A0A0A]">Products</h1>
          <p className="text-[#6B7280] mt-1">{PRODUCTS.length} products total</p>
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
      <div className="mb-5 max-w-md">
        <Input
          placeholder="Search products by name or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          icon={<Search className="w-4 h-4" />}
        />
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-2xl border border-black/6 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-black/6 bg-[#FAFAF8]">
                {["Product", "Category", "Price", "Discount", "Rating", "Status", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-3.5 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/4">
              {filtered.map((product) => (
                <tr key={product.id} className="hover:bg-[#FAFAF8] transition-colors group">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-[#F3F2F0] shrink-0">
                        <Image src={product.image} alt={product.name} fill className="object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0A0A0A] truncate max-w-[200px]">{product.name}</p>
                        <p className="text-xs text-[#6B7280] truncate max-w-[200px]">{product.short_description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="default" size="sm">{product.category}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm font-bold text-[#0A0A0A]">{formatPrice(product.price)}</p>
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
                      <span className="text-sm font-semibold text-[#0A0A0A]">{product.rating}</span>
                      <span className="text-xs text-[#6B7280]">({product.review_count.toLocaleString()})</span>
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
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => window.open(`/products/${product.slug}`, "_blank")}
                        className="p-1.5 text-[#9CA3AF] hover:text-[#0A0A0A] hover:bg-black/5 rounded-lg transition-all"
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => { setEditProduct(product); setShowForm(true); }}
                        className="p-1.5 text-[#9CA3AF] hover:text-[#0A0A0A] hover:bg-black/5 rounded-lg transition-all"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        className="p-1.5 text-[#9CA3AF] hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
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
        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-[#6B7280] text-sm">No products found for &quot;{search}&quot;</p>
          </div>
        )}
      </div>

      {/* Add/Edit Product Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeForm}
          >
            <motion.div
              initial={{ scale: 0.96, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: 16, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white border border-black/8 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-[0_25px_80px_rgba(0,0,0,0.15)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-6 border-b border-black/6">
                <h2 className="text-xl font-bold text-[#0A0A0A]">
                  {editProduct ? "Edit Product" : "Add New Product"}
                </h2>
                <button
                  onClick={closeForm}
                  className="p-1.5 text-[#9CA3AF] hover:text-[#0A0A0A] hover:bg-black/5 rounded-lg transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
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
                <div className="flex items-center gap-6 p-4 bg-[#FAFAF8] rounded-xl border border-black/5">
                  {[
                    { id: "featured", label: "Featured" },
                    { id: "trending", label: "Trending" },
                    { id: "published", label: "Published" },
                  ].map((toggle) => (
                    <label key={toggle.id} className="flex items-center gap-2 cursor-pointer select-none">
                      <input type="checkbox" className="accent-[#FF6B35] w-4 h-4" defaultChecked={editProduct?.[toggle.id as keyof typeof editProduct] as boolean} />
                      <span className="text-sm font-medium text-[#6B7280]">{toggle.label}</span>
                    </label>
                  ))}
                </div>
                <div className="flex gap-3 pt-2">
                  <Button className="flex-1" onClick={closeForm}>
                    {editProduct ? "Save Changes" : "Create Product"}
                  </Button>
                  <Button variant="secondary" onClick={closeForm}>Cancel</Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
