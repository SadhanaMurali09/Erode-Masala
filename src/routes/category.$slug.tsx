import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Filter, X, ChevronDown, Crown } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, getProductsByCategory } from "@/lib/products";
import type { LocalProduct, ProductCategory } from "@/lib/products";
import { useProductAdminStore } from "@/stores/productAdminStore";

export const Route = createFileRoute("/category/$slug")({
  component: CategoryPage,
});

const PRICE_RANGES = [
  { label: "All prices", min: 0, max: Infinity },
  { label: "Under ₹50", min: 0, max: 49 },
  { label: "₹50 – ₹100", min: 50, max: 100 },
  { label: "₹100 – ₹200", min: 100, max: 200 },
  { label: "Above ₹200", min: 200, max: Infinity },
];

function CategoryPage() {
  const { slug } = Route.useParams();
  const cat = CATEGORIES.find((c) => c.slug === slug);
  const hiddenIds = useProductAdminStore((s) => s.hiddenIds);
  const allProducts = getProductsByCategory(slug as ProductCategory, hiddenIds);

  const [priceRange, setPriceRange] = useState(0);
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc" | "rating">("default");
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = allProducts
    .filter((p) => {
      const range = PRICE_RANGES[priceRange];
      return p.price >= range.min && p.price <= range.max;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  if (!cat) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-center px-4">
        <div>
          <h1 className="font-display text-3xl font-bold" style={{ color: "#F3E8D6" }}>Category not found</h1>
          <Link to="/" className="mt-4 inline-block text-sm hover:underline" style={{ color: "#C9A24A" }}>← Back to home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "#1A0909" }}>
      {/* Category Hero Banner */}
      <section
        className="relative overflow-hidden py-18 text-white"
        style={{ background: cat.gradient, paddingTop: "5rem", paddingBottom: "4.5rem" }}
      >
        {/* Gold shimmer overlay */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(201,162,74,0.12) 0%, transparent 60%)" }}
        />
        <div
          className="absolute inset-0 opacity-15"
          style={{ backgroundImage: "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.5) 0%, transparent 60%)" }}
        />
        {/* Bottom ornamental line */}
        <div
          className="absolute bottom-0 inset-x-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(201,162,74,0.6), #E8C87A, rgba(201,162,74,0.6), transparent)" }}
        />

        <div className="relative mx-auto max-w-7xl px-5">
          <Link
            to="/"
            className="mb-7 inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>

          <div className="flex items-center gap-5">
            <span className="text-6xl drop-shadow-xl">{cat.emoji}</span>
            <div>
              <p
                className="text-[10px] tracking-[0.25em] uppercase font-medium mb-2"
                style={{ color: "rgba(255,255,255,0.65)" }}
              >
                Erode Masala Collection
              </p>
              <h1 className="font-display text-4xl font-bold md:text-5xl text-white">{cat.label}</h1>
              <p className="mt-2 text-sm text-white/80">{cat.description}</p>
            </div>
          </div>

          <div className="mt-8 flex gap-8">
            {[
              [String(cat.count), "Products"],
              ["100%", "Natural"],
              ["Fresh", "Ground Daily"],
            ].map(([val, label]) => (
              <div key={label} className="text-center">
                <p className="font-display text-2xl font-bold text-white">{val}</p>
                <p className="text-xs text-white/60 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category navigation pills */}
      <div
        className="sticky z-30"
        style={{
          top: "61px",
          background: "rgba(26,9,9,0.95)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(201,162,74,0.15)",
        }}
      >
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex gap-2 overflow-x-auto py-3 scrollbar-hide">
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                to="/category/$slug"
                params={{ slug: c.slug }}
                className="flex-shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all"
                style={c.slug === slug ? {
                  background: "linear-gradient(135deg, #C9A24A, #E0C070)",
                  color: "#1A0909",
                  boxShadow: "0 2px 12px rgba(201,162,74,0.4)",
                } : {
                  border: "1px solid rgba(201,162,74,0.25)",
                  color: "#C7B9AE",
                  background: "transparent",
                }}
                onMouseEnter={e => {
                  if (c.slug !== slug) {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,162,74,0.6)";
                    (e.currentTarget as HTMLElement).style.color = "#C9A24A";
                  }
                }}
                onMouseLeave={e => {
                  if (c.slug !== slug) {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,162,74,0.25)";
                    (e.currentTarget as HTMLElement).style.color = "#C7B9AE";
                  }
                }}
              >
                {c.emoji} {c.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="mx-auto max-w-7xl px-5 py-12">
        {/* Controls */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm" style={{ color: "#C7B9AE" }}>
            Showing <strong style={{ color: "#C9A24A" }}>{filtered.length}</strong>
            <span style={{ color: "#C7B9AE" }}> of {allProducts.length} products</span>
          </p>
          <div className="flex items-center gap-3">
            {/* Price filter */}
            <div className="relative">
              <button
                onClick={() => setFilterOpen((o) => !o)}
                className="flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all"
                style={{ border: "1px solid rgba(201,162,74,0.25)", color: "#C7B9AE", background: "transparent" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = "#C9A24A"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,162,74,0.25)"}
              >
                <Filter className="h-3 w-3" style={{ color: "#C9A24A" }} />
                Price: {PRICE_RANGES[priceRange].label}
                <ChevronDown className="h-3 w-3" />
              </button>
              {filterOpen && (
                <div
                  className="absolute right-0 top-full z-20 mt-1 w-44 rounded-xl py-1 shadow-xl"
                  style={{ background: "#2D0F10", border: "1px solid rgba(201,162,74,0.25)" }}
                >
                  {PRICE_RANGES.map((r, i) => (
                    <button
                      key={r.label}
                      onClick={() => { setPriceRange(i); setFilterOpen(false); }}
                      className="flex w-full items-center px-4 py-2.5 text-xs transition-colors hover:bg-[rgba(201,162,74,0.08)]"
                      style={{ color: i === priceRange ? "#C9A24A" : "#C7B9AE", fontWeight: i === priceRange ? 600 : 400 }}
                    >
                      {i === priceRange && "✓ "}{r.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium outline-none cursor-pointer"
              style={{
                border: "1px solid rgba(201,162,74,0.25)",
                background: "#2D0F10",
                color: "#C7B9AE",
              }}
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Active price filter chip */}
        {priceRange !== 0 && (
          <div className="mb-6 flex gap-2">
            <button
              onClick={() => setPriceRange(0)}
              className="flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium transition-all hover:opacity-80"
              style={{ background: "rgba(201,162,74,0.12)", color: "#C9A24A", border: "1px solid rgba(201,162,74,0.3)" }}
            >
              {PRICE_RANGES[priceRange].label} <X className="h-3 w-3" />
            </button>
          </div>
        )}

        {/* Product grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div
              className="mb-6 flex h-20 w-20 items-center justify-center rounded-full"
              style={{ background: "rgba(201,162,74,0.08)", border: "1px solid rgba(201,162,74,0.2)" }}
            >
              <span className="text-4xl">🫙</span>
            </div>
            <p className="font-display text-xl" style={{ color: "#F3E8D6" }}>No products in this range</p>
            <button
              onClick={() => setPriceRange(0)}
              className="btn-gold mt-6 text-sm"
            >
              Clear filter
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
