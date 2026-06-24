"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, X, TrendingUp, Zap, Star } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { PRODUCTS, CATEGORIES } from "@/lib/demo-data";
import { Input } from "@/components/ui/Input";
import type { SortOption } from "@/types";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "popular", label: "Most Popular" },
  { value: "newest", label: "Newest First" },
  { value: "discount", label: "Biggest Discount" },
  { value: "rating", label: "Highest Rated" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
];

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("popular");
  const [filterFeatured, setFilterFeatured] = useState(false);
  const [filterTrending, setFilterTrending] = useState(false);
  const [filterDeals, setFilterDeals] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = [...PRODUCTS];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.short_description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q))
      );
    }

    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category_slug === selectedCategory);
    }

    if (filterFeatured) result = result.filter((p) => p.featured);
    if (filterTrending) result = result.filter((p) => p.trending);
    if (filterDeals) result = result.filter((p) => p.discount > 10);

    switch (sortBy) {
      case "newest": result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()); break;
      case "discount": result.sort((a, b) => b.discount - a.discount); break;
      case "rating": result.sort((a, b) => b.rating - a.rating); break;
      case "price-low": result.sort((a, b) => a.price - b.price); break;
      case "price-high": result.sort((a, b) => b.price - a.price); break;
      default: result.sort((a, b) => b.review_count - a.review_count);
    }

    return result;
  }, [search, selectedCategory, sortBy, filterFeatured, filterTrending, filterDeals]);

  return (
    <div className="min-h-screen bg-[#050505] pt-16">
      {/* Page Header */}
      <div className="bg-gradient-to-b from-[#0A0A0A] to-[#050505] border-b border-[rgba(255,255,255,0.06)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-sm font-semibold text-[#FF6B35] uppercase tracking-widest mb-2 block">All Products</span>
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-3">
              Find Your Next{" "}
              <span className="text-gradient">Obsession</span>
            </h1>
            <p className="text-[#9CA3AF] text-lg max-w-2xl mx-auto">
              {PRODUCTS.length} products reviewed, tested, and curated by our team of obsessive deal hunters.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="flex-1 relative">
            <Input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              icon={<Search className="w-4 h-4" />}
            />
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="h-11 px-4 bg-[#0F0F0F] border border-[rgba(255,255,255,0.08)] text-white rounded-[10px] text-sm focus:outline-none focus:border-[#FF6B35] cursor-pointer"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          {/* Filter Toggle */}
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex items-center gap-2 h-11 px-4 bg-[#0F0F0F] border border-[rgba(255,255,255,0.08)] text-white rounded-[10px] text-sm hover:border-[rgba(255,107,53,0.3)] transition-all"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#9CA3AF]" />
            Filters
            {(filterFeatured || filterTrending || filterDeals) && (
              <span className="w-2 h-2 rounded-full bg-[#FF6B35]" />
            )}
          </button>
        </div>

        {/* Filter Panel */}
        {filtersOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mb-6 p-5 glass-card rounded-2xl"
          >
            <div className="flex flex-col sm:flex-row gap-6">
              {/* Quick Filters */}
              <div>
                <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wide mb-3">Quick Filters</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Featured", icon: Zap, active: filterFeatured, toggle: () => setFilterFeatured(!filterFeatured) },
                    { label: "Trending", icon: TrendingUp, active: filterTrending, toggle: () => setFilterTrending(!filterTrending) },
                    { label: "On Sale", icon: Star, active: filterDeals, toggle: () => setFilterDeals(!filterDeals) },
                  ].map((f) => (
                    <button
                      key={f.label}
                      onClick={f.toggle}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                        f.active
                          ? "bg-[rgba(255,107,53,0.2)] border border-[rgba(255,107,53,0.4)] text-[#FF6B35]"
                          : "bg-[#141414] border border-[rgba(255,255,255,0.08)] text-[#9CA3AF] hover:text-white"
                      }`}
                    >
                      <f.icon className="w-3.5 h-3.5" />
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear */}
              {(filterFeatured || filterTrending || filterDeals) && (
                <button
                  onClick={() => { setFilterFeatured(false); setFilterTrending(false); setFilterDeals(false); }}
                  className="flex items-center gap-1 text-sm text-[#9CA3AF] hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" /> Clear filters
                </button>
              )}
            </div>
          </motion.div>
        )}

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              selectedCategory === "all"
                ? "bg-[rgba(255,107,53,0.15)] border border-[rgba(255,107,53,0.3)] text-[#FF6B35]"
                : "bg-[#0F0F0F] border border-[rgba(255,255,255,0.08)] text-[#9CA3AF] hover:text-white"
            }`}
          >
            All ({PRODUCTS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedCategory === cat.slug
                  ? "bg-[rgba(255,107,53,0.15)] border border-[rgba(255,107,53,0.3)] text-[#FF6B35]"
                  : "bg-[#0F0F0F] border border-[rgba(255,255,255,0.08)] text-[#9CA3AF] hover:text-white"
              }`}
            >
              <span>{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-[#9CA3AF]">
            Showing <span className="text-white font-semibold">{filtered.length}</span> of {PRODUCTS.length} products
          </p>
          {search && (
            <button onClick={() => setSearch("")} className="flex items-center gap-1 text-sm text-[#9CA3AF] hover:text-white">
              <X className="w-3.5 h-3.5" /> Clear search
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">🔍</p>
            <h3 className="text-xl font-bold text-white mb-2">No products found</h3>
            <p className="text-[#9CA3AF]">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
