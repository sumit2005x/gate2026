"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { DigitalProduct } from "@/lib/types";
import { Search, ArrowUpDown } from "lucide-react";

export default function BrowsePage() {
  const [products, setProducts] = useState<DigitalProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const categories = [
    { slug: "all", name: "All Titles" },
    { slug: "gate-preparation", name: "GATE Preparation" },
    { slug: "chemical-engineering", name: "Chemical Engineering" },
    { slug: "civil-engineering", name: "Civil Engineering" },
    { slug: "electrical-engineering", name: "Electrical Engineering" },
    { slug: "mechanical-engineering", name: "Mechanical Engineering" },
    { slug: "computer-science", name: "Computer Science" },
    { slug: "electronics", name: "Electronics & Comm." },
  ];

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (selectedCategory !== "all") params.append("category", selectedCategory);
        if (search) params.append("search", search);
        if (sortBy) params.append("sort", sortBy);

        const res = await fetch(`/api/products?${params.toString()}`, {
          cache: "no-store",
        });
        const data = await res.json();
        if (data.success) {
          setProducts(data.products);
        }
      } catch (err) {
        console.error("Failed to load products", err);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [selectedCategory, search, sortBy]);

  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <Navbar />

      <main className="flex-1 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-2xl mb-8 space-y-2">
            <span className="meta-tag block">CATALOG</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Browse Publications
            </h1>
            <p className="text-xs sm:text-sm text-ink-2">
              Instant PDF downloads and offline CBT exam simulators.
            </p>
          </div>

          {/* Search & Filter Controls */}
          <div className="space-y-3.5 mb-8 pb-5 border-b border-rule">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {/* Search bar */}
              <div className="relative flex-1 max-w-md">
                <Search className="w-3.5 h-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by title, subject, exam..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2 text-xs rounded-lg border border-rule bg-paper-2 text-ink placeholder:text-muted focus:outline-none focus:border-ink transition-colors"
                />
              </div>

              {/* Sort selector */}
              <div className="flex items-center gap-2 self-end sm:self-auto">
                <ArrowUpDown className="w-3.5 h-3.5 text-muted" />
                <span className="text-xs font-mono text-muted">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs font-mono bg-paper-2 text-ink border border-rule rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-ink"
                >
                  <option value="newest">Newest first</option>
                  <option value="popular">Most popular</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                </select>
              </div>
            </div>

            {/* Category Filter Buttons */}
            <div className="flex items-center gap-1.5 overflow-x-auto pt-1">
              {categories.map((c) => (
                <button
                  key={c.slug}
                  onClick={() => setSelectedCategory(c.slug)}
                  className={`text-xs font-mono whitespace-nowrap px-3 py-1 rounded-lg border transition-colors ${
                    selectedCategory === c.slug
                      ? "bg-ink text-paper border-ink font-medium"
                      : "bg-paper-2 text-ink-2 border-rule hover:text-ink"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          {loading ? (
            <div className="py-16 text-center font-mono text-xs text-muted">
              Loading titles...
            </div>
          ) : products.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <p className="font-serif text-xl text-ink">No publications found</p>
              <p className="text-xs text-muted">
                Try modifying your search or clearing active filters.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("all");
                }}
                className="btn-line text-xs py-1.5 px-3.5 rounded-lg mt-2"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {products.map((p, idx) => (
                <ProductCard key={p.id} product={p} index={idx} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
