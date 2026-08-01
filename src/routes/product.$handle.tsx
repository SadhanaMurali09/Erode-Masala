import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Plus, Minus, ShoppingCart, Star, Leaf, Truck, Shield, Heart, Share2, Crown } from "lucide-react";
import { toast } from "sonner";
import { getProductByHandle, PRODUCTS } from "@/lib/products";
import { useCartStore } from "@/stores/cartStore";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/product/$handle")({
  head: ({ params }) => {
    const p = getProductByHandle(params.handle);
    const name = p?.name ?? params.handle.split("-").map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    const title = `${name} | Erode Masala`;
    const description = p?.description ?? `Buy ${name} from Erode Masala — stone-ground, authentic South Indian spice.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: ProductPage,
});

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i < Math.floor(rating) ? "fill-[#C9A24A] text-[#C9A24A]" : "text-[#C9A24A]/20 fill-[#C9A24A]/10"}`}
          />
        ))}
      </div>
      <span className="text-sm font-semibold" style={{ color: "#F3E8D6" }}>{rating}</span>
      <span className="text-sm" style={{ color: "#C7B9AE" }}>({count} reviews)</span>
    </div>
  );
}

function ProductPage() {
  const { handle } = Route.useParams();
  const product = getProductByHandle(handle);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const [qty, setQty] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<"description" | "benefits" | "usage">("description");

  if (!product) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-center px-4">
        <div>
          <h1 className="font-display text-3xl font-bold" style={{ color: "#F3E8D6" }}>Product not found</h1>
          <Link to="/" className="mt-4 inline-block text-sm transition-colors hover:underline" style={{ color: "#C9A24A" }}>← Back to home</Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, qty);
    toast.success(`${product.name} added to cart!`, { position: "top-center" });
    openCart();
  };

  const handleBuyNow = () => {
    addItem(product, qty);
    const msg = `Hello! I'd like to order:\n• ${product.name} (${product.weight}) x${qty} = ₹${product.price * qty}\n\nPlease confirm availability.`;
    window.open(`https://wa.me/919999999999?text=${encodeURIComponent(msg)}`, "_blank");
  };

  // Related products — same category, exclude current
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  // Fake reviews
  const REVIEWS = [
    { name: "Meena S.", city: "Chennai", rating: 5, date: "Jun 2026", text: "Absolutely authentic flavour! Exactly what my grandmother used to make." },
    { name: "Rajan K.", city: "Bangalore", rating: 5, date: "May 2026", text: "Fresh, aromatic and high quality. Will order again without hesitation!" },
    { name: "Priya V.", city: "Coimbatore", rating: 4, date: "May 2026", text: "Very good product. Packaging is neat and the flavour is on point." },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#1A0909" }}>
      {/* Breadcrumb */}
      <div style={{ background: "rgba(45,15,16,0.6)", borderBottom: "1px solid rgba(201,162,74,0.12)" }}>
        <div className="mx-auto max-w-7xl px-5 py-3">
          <nav className="flex items-center gap-2 text-xs" style={{ color: "#C7B9AE" }}>
            <Link to="/" className="hover:text-[#C9A24A] transition-colors">Home</Link>
            <span style={{ color: "rgba(201,162,74,0.4)" }}>›</span>
            <Link to="/category/$slug" params={{ slug: product.category }} className="hover:text-[#C9A24A] transition-colors">{product.categoryLabel}</Link>
            <span style={{ color: "rgba(201,162,74,0.4)" }}>›</span>
            <span style={{ color: "#F3E8D6" }} className="font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main product section */}
      <div className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid gap-14 lg:grid-cols-2">
          {/* Left: Product Visual */}
          <div className="space-y-5">
            <div
              className="overflow-hidden rounded-3xl shadow-2xl relative image-gold-overlay"
              style={{
                border: "1px solid rgba(201,162,74,0.25)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(201,162,74,0.06)",
              }}
            >
              {product.imageSrc ? (
                <>
                  <img
                    src={product.imageSrc}
                    alt={product.name}
                    className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  {/* Gold corner decorations */}
                  <div className="absolute top-3 left-3 w-7 h-7 border-t-2 border-l-2" style={{ borderColor: "#C9A24A" }} />
                  <div className="absolute top-3 right-3 w-7 h-7 border-t-2 border-r-2" style={{ borderColor: "#C9A24A" }} />
                  <div className="absolute bottom-3 left-3 w-7 h-7 border-b-2 border-l-2" style={{ borderColor: "#C9A24A" }} />
                  <div className="absolute bottom-3 right-3 w-7 h-7 border-b-2 border-r-2" style={{ borderColor: "#C9A24A" }} />
                </>
              ) : (
                <div
                  className="aspect-square w-full flex flex-col items-center justify-center relative overflow-hidden"
                  style={{ background: product.gradient }}
                >
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-8 right-8 h-40 w-40 rounded-full bg-white blur-2xl" />
                    <div className="absolute bottom-8 left-8 h-24 w-24 rounded-full bg-white blur-xl" />
                  </div>
                  {/* Gold shimmer layer */}
                  <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(201,162,74,0.15) 0%, transparent 60%)" }} />
                  <span className="relative text-9xl mb-6 animate-float drop-shadow-2xl">{product.emoji}</span>
                  <div className="relative text-center px-8">
                    <p className="font-display text-3xl font-bold text-white drop-shadow-lg">ERODE MASALA</p>
                    <p className="mt-2 text-lg font-semibold text-white/90 uppercase tracking-wide">{product.name}</p>
                    <div
                      className="mt-3 inline-block rounded-full px-5 py-1.5 text-sm text-white font-medium"
                      style={{ background: "rgba(201,162,74,0.25)", backdropFilter: "blur(8px)" }}
                    >
                      {product.weight} • ₹{product.price}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Leaf, label: "100% Natural" },
                { icon: Shield, label: "No Preservatives" },
                { icon: Truck, label: "Pan-India Delivery" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-2 rounded-xl p-3.5 text-center transition-all hover:border-[rgba(201,162,74,0.5)]"
                  style={{ background: "rgba(201,162,74,0.05)", border: "1px solid rgba(201,162,74,0.18)" }}
                >
                  <Icon className="h-4 w-4" style={{ color: "#C9A24A" }} />
                  <span className="text-[11px] font-medium" style={{ color: "#C7B9AE" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <span
                  className="inline-block rounded-full px-3 py-1 text-xs font-semibold mb-4"
                  style={{ background: "rgba(201,162,74,0.12)", color: "#C9A24A", border: "1px solid rgba(201,162,74,0.25)" }}
                >
                  {product.categoryLabel}
                </span>
                <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl" style={{ color: "#F3E8D6" }}>
                  {product.name}
                </h1>
                <p className="mt-2 text-sm" style={{ color: "#C7B9AE" }}>{product.weight}</p>
              </div>
              <div className="flex gap-2 mt-1">
                <button
                  onClick={() => setWishlisted((w) => !w)}
                  className="flex h-10 w-10 items-center justify-center rounded-full transition-all hover:scale-110"
                  style={{ border: "1px solid rgba(201,162,74,0.25)", background: "rgba(201,162,74,0.06)" }}
                  aria-label="Wishlist"
                >
                  <Heart className={`h-4 w-4 ${wishlisted ? "fill-red-400 text-red-400" : ""}`} style={!wishlisted ? { color: "#C7B9AE" } : {}} />
                </button>
                <button
                  onClick={() => navigator.share?.({ title: product.name, url: window.location.href })}
                  className="flex h-10 w-10 items-center justify-center rounded-full transition-all hover:scale-110"
                  style={{ border: "1px solid rgba(201,162,74,0.25)", background: "rgba(201,162,74,0.06)" }}
                  aria-label="Share"
                >
                  <Share2 className="h-4 w-4" style={{ color: "#C7B9AE" }} />
                </button>
              </div>
            </div>

            <div className="mt-5">
              <StarRating rating={product.rating} count={product.reviews} />
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span
                className="font-display text-4xl font-bold"
                style={{ background: "linear-gradient(135deg, #C9A24A, #E8C87A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
              >
                ₹{product.price}
              </span>
              <span className="text-sm" style={{ color: "#C7B9AE" }}>(incl. all taxes)</span>
            </div>

            <div className="my-7 h-px" style={{ background: "linear-gradient(90deg, rgba(201,162,74,0.4), transparent)" }} />

            {/* Tabs */}
            <div>
              <div className="flex gap-1" style={{ borderBottom: "1px solid rgba(201,162,74,0.15)" }}>
                {(["description", "benefits", "usage"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2.5 text-sm font-medium capitalize transition-all ${
                      activeTab === tab
                        ? "border-b-2"
                        : ""
                    }`}
                    style={{
                      borderBottomColor: activeTab === tab ? "#C9A24A" : "transparent",
                      color: activeTab === tab ? "#C9A24A" : "#C7B9AE",
                      marginBottom: "-1px",
                      fontFamily: "Poppins, sans-serif",
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="mt-5 text-sm leading-relaxed min-h-[80px]" style={{ color: "#C7B9AE" }}>
                {activeTab === "description" && <p>{product.description}</p>}
                {activeTab === "benefits" && (
                  <ul className="space-y-2.5">
                    {product.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-2.5">
                        <span
                          className="h-1.5 w-1.5 rounded-full flex-shrink-0"
                          style={{ background: "linear-gradient(135deg, #C9A24A, #E8C87A)" }}
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {activeTab === "usage" && <p>{product.usage}</p>}
              </div>
            </div>

            <div
              className="mt-6 rounded-xl p-4"
              style={{ background: "rgba(201,162,74,0.05)", border: "1px solid rgba(201,162,74,0.18)" }}
            >
              <p className="text-xs font-semibold mb-1.5" style={{ color: "#C9A24A", letterSpacing: "0.05em", textTransform: "uppercase" }}>Ingredients</p>
              <p className="text-sm" style={{ color: "#F3E8D6" }}>{product.ingredients}</p>
            </div>

            <div className="my-7 h-px" style={{ background: "linear-gradient(90deg, rgba(201,162,74,0.4), transparent)" }} />

            {/* Quantity + Actions */}
            <div className="space-y-4">
              <div className="flex items-center gap-5">
                <span className="text-sm font-medium" style={{ color: "#C7B9AE", fontFamily: "Poppins, sans-serif" }}>Quantity</span>
                <div
                  className="flex items-center rounded-full"
                  style={{ border: "1px solid rgba(201,162,74,0.3)", background: "rgba(201,162,74,0.06)" }}
                >
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[rgba(201,162,74,0.15)]"
                  >
                    <Minus className="h-4 w-4" style={{ color: "#C9A24A" }} />
                  </button>
                  <span className="w-10 text-center font-bold text-lg" style={{ color: "#F3E8D6" }}>{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[rgba(201,162,74,0.15)]"
                  >
                    <Plus className="h-4 w-4" style={{ color: "#C9A24A" }} />
                  </button>
                </div>
                <span className="text-sm" style={{ color: "#C7B9AE" }}>
                  Total: <strong style={{ color: "#C9A24A" }}>₹{product.price * qty}</strong>
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className="btn-gold flex flex-1 items-center justify-center gap-2 py-3.5"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold transition-all"
                  style={{
                    border: "2px solid #C9A24A",
                    color: "#C9A24A",
                    background: "transparent",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = "#C9A24A";
                    (e.currentTarget as HTMLElement).style.color = "#1A0909";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                    (e.currentTarget as HTMLElement).style.color = "#C9A24A";
                  }}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <section className="mt-20">
          <div className="flex items-center gap-4 mb-10">
            <Crown className="h-6 w-6" style={{ color: "#C9A24A" }} />
            <h2 className="font-display text-3xl font-bold" style={{ color: "#F3E8D6" }}>Customer Reviews</h2>
            <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, rgba(201,162,74,0.4), transparent)" }} />
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {REVIEWS.map((r) => (
              <div
                key={r.name}
                className="royal-card p-5"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} className="h-3.5 w-3.5 fill-[#C9A24A] text-[#C9A24A]" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#C7B9AE" }}>"{r.text}"</p>
                <div className="mt-5 flex items-center justify-between pt-4" style={{ borderTop: "1px solid rgba(201,162,74,0.12)" }}>
                  <div className="flex items-center gap-2">
                    <div
                      className="h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{ background: "rgba(201,162,74,0.15)", border: "1px solid rgba(201,162,74,0.3)", color: "#C9A24A" }}
                    >
                      {r.name[0]}
                    </div>
                    <div>
                      <p className="text-xs font-semibold" style={{ color: "#F3E8D6" }}>{r.name}</p>
                      <p className="text-[11px]" style={{ color: "#C7B9AE" }}>{r.city}</p>
                    </div>
                  </div>
                  <span className="text-[11px]" style={{ color: "rgba(199,185,174,0.5)" }}>{r.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-20">
            <div className="mb-10 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h2 className="font-display text-3xl font-bold" style={{ color: "#F3E8D6" }}>You May Also Like</h2>
              </div>
              <Link
                to="/category/$slug"
                params={{ slug: product.category }}
                className="text-sm font-semibold transition-colors hover:underline"
                style={{ color: "#C9A24A" }}
              >
                View all →
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}