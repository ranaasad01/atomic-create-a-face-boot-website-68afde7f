"use client";

import { useState, useMemo } from "react";
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { products, getAllSizes, getAllCategories } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Breadcrumb from "@/components/Breadcrumb";

const colorOptions = [
  { label: "Black", value: "#1a1a1a" },
  { label: "Brown", value: "#4a3728" },
  { label: "Tan", value: "#c8a96e" },
  { label: "White", value: "#ffffff" },
  { label: "Navy", value: "#2c3e50" },
  { label: "Olive", value: "#556B2F" },
];

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Best Rated", value: "rating" },
  { label: "Most Reviews", value: "reviews" },
];

export default function ShopPage() {
  const allSizes = getAllSizes();
  const allCategories = getAllCategories();

  const [selectedSizes, setSelectedSizes] = useState<number[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(500);
  const [sortBy, setSortBy] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggleSize = (size: number) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const clearFilters = () => {
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedCategories([]);
    setMaxPrice(500);
    setSortBy("featured");
  };

  const filtered = useMemo(() => {
    let result = [...products];
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }
    if (selectedSizes.length > 0) {
      result = result.filter((p) => selectedSizes.some((s) => p.sizes.includes(s)));
    }
    if (selectedColors.length > 0) {
      result = result.filter((p) => selectedColors.some((c) => p.colors.includes(c)));
    }
    result = result.filter((p) => p.price <= maxPrice);

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "reviews":
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }
    return result;
  }, [selectedSizes, selectedColors, selectedCategories, maxPrice, sortBy]);

  const hasActiveFilters =
    selectedSizes.length > 0 ||
    selectedColors.length > 0 ||
    selectedCategories.length > 0 ||
    maxPrice < 500;

  const FilterPanel = () => (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Category</h3>
        <div className="space-y-2">
          {allCategories.map((cat) => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer group">
              <div
                onClick={() => toggleCategory(cat)}
                className={
                  "w-4 h-4 rounded border flex items-center justify-center cursor-pointer transition-colors " +
                  (selectedCategories.includes(cat)
                    ? "bg-[#c8a96e] border-[#c8a96e]"
                    : "border-white/30 group-hover:border-[#c8a96e]")
                }
              >
                {selectedCategories.includes(cat) && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                )}
              </div>
              <span
                onClick={() => toggleCategory(cat)}
                className="text-white/70 text-sm cursor-pointer group-hover:text-white transition-colors"
              >
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
          Max Price: <span className="text-[#c8a96e]">${maxPrice}</span>
        </h3>
        <input
          type="range"
          min={100}
          max={500}
          step={25}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#c8a96e]"
        />
        <div className="flex justify-between text-white/40 text-xs mt-1">
          <span>$100</span>
          <span>$500</span>
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Size (US)</h3>
        <div className="flex flex-wrap gap-2">
          {allSizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={
                "w-10 h-10 rounded-lg text-sm font-medium transition-all " +
                (selectedSizes.includes(size)
                  ? "bg-[#c8a96e] text-[#1a1a1a] font-bold"
                  : "bg-white/10 text-white/70 hover:bg-white/20")
              }
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div>
        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Color</h3>
        <div className="flex flex-wrap gap-3">
          {colorOptions.map((color) => (
            <button
              key={color.value}
              onClick={() => toggleColor(color.value)}
              title={color.label}
              className={
                "w-8 h-8 rounded-full border-2 transition-all " +
                (selectedColors.includes(color.value)
                  ? "border-[#c8a96e] scale-110"
                  : "border-white/20 hover:border-white/50")
              }
              style={{ backgroundColor: color.value }}
            />
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="w-full border border-white/20 text-white/70 hover:text-white hover:border-white/40 text-sm py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <X size={14} />
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      {/* Header */}
      <div className="bg-[#111111] border-b border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
          <h1 className="text-4xl font-black text-white mt-4 mb-2">All Boots</h1>
          <p className="text-white/50">Discover our complete collection of premium footwear</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="lg:hidden flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
            >
              <SlidersHorizontal size={16} />
              Filters
              {hasActiveFilters && (
                <span className="bg-[#c8a96e] text-[#1a1a1a] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {selectedSizes.length + selectedColors.length + selectedCategories.length}
                </span>
              )}
            </button>
            <p className="text-white/50 text-sm">
              <span className="text-white font-semibold">{filtered.length}</span> products
            </p>
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-white/10 border border-white/20 text-white text-sm px-4 py-2.5 pr-10 rounded-lg focus:outline-none focus:border-[#c8a96e] cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-[#1a1a1a]">
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none" />
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24 bg-[#1e1e1e] border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white font-bold">Filters</h2>
                {hasActiveFilters && (
                  <button onClick={clearFilters} className="text-[#c8a96e] text-xs hover:text-white transition-colors">
                    Clear all
                  </button>
                )}
              </div>
              <FilterPanel />
            </div>
          </aside>

          {/* Mobile Filters Drawer */}
          {filtersOpen && (
            <div className="lg:hidden fixed inset-0 z-50 flex">
              <div className="absolute inset-0 bg-black/60" onClick={() => setFiltersOpen(false)} />
              <div className="relative ml-auto w-80 bg-[#1e1e1e] h-full overflow-y-auto p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-white font-bold text-lg">Filters</h2>
                  <button onClick={() => setFiltersOpen(false)} className="text-white/60 hover:text-white">
                    <X size={20} />
                  </button>
                </div>
                <FilterPanel />
                <button
                  onClick={() => setFiltersOpen(false)}
                  className="mt-6 w-full bg-[#c8a96e] text-[#1a1a1a] font-bold py-3 rounded-lg"
                >
                  Show {filtered.length} Results
                </button>
              </div>
            </div>
          )}

          {/* Product Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-white/50 text-lg mb-4">No boots match your filters.</p>
                <button
                  onClick={clearFilters}
                  className="text-[#c8a96e] hover:text-white text-sm font-semibold transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
