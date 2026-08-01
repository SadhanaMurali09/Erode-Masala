import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Heart, Star, Plus, Minus, ShoppingCart, Eye } from "lucide-react";
import { toast } from "sonner";
import { useCartStore } from "@/stores/cartStore";
import type { LocalProduct } from "@/lib/products";

interface ProductCardProps {
  product: LocalProduct;
  onQuickView?: (product: LocalProduct) => void;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3 w-3 ${
            i < Math.floor(rating)
              ? "fill-[#C9A24A] text-[#C9A24A]"
              : i < rating
              ? "fill-[#C9A24A]/40 text-[#C9A24A]"
              : "fill-transparent text-[#C9A24A]/20"
          }`}
        />
      ))}
      <span className="ml-1 text-[10px]" style={{ color: "#C7B9AE" }}>({rating})</span>
    </div>
  );
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const [qty, setQty] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(product, qty);
    toast.success(`${product.name} added to cart!`, {
      position: "top-center",
      duration: 1800,
    });
    openCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
    setQty(1);
  };

  return (
    <article
      className="product-card group relative flex flex-col overflow-hidden h-full"
      style={{
        borderRadius: "12px",
        background: "#2D0F10",
        border: "1px solid rgba(201,162,74,0.18)",
      }}
    >
      {/* ── Image / Gradient ─────────────────────────── */}
      <div className="relative overflow-hidden flex-shrink-0">
        <Link to="/product/$handle" params={{ handle: product.handle }}>
          <div
            className="aspect-square w-full flex flex-col items-center justify-center relative overflow-hidden product-image"
            style={{ background: product.gradient }}
          >
            {/* White glow orbs */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-3 right-3 h-16 w-16 sm:h-24 sm:w-24 rounded-full bg-white blur-xl" />
              <div className="absolute bottom-3 left-3 h-10 w-10 sm:h-16 sm:w-16 rounded-full bg-white blur-lg" />
            </div>
            {/* Gold shimmer */}
            <div
              className="absolute inset-0 opacity-20"
              style={{ background: "linear-gradient(135deg, rgba(201,162,74,0.3) 0%, transparent 60%)" }}
            />
            {/* Emoji */}
            <span className="relative text-4xl sm:text-6xl mb-2 animate-float drop-shadow-lg">{product.emoji}</span>
            {/* Brand label */}
            <div className="relative text-center px-2 sm:px-4">
              <p className="font-display text-[10px] sm:text-sm font-bold text-white leading-tight drop-shadow">
                ERODE MASALA
              </p>
              <p className="text-[8px] sm:text-[10px] font-semibold text-white/90 mt-0.5 tracking-wider uppercase line-clamp-1">
                {product.name}
              </p>
            </div>
          </div>
        </Link>

        {/* Wishlist button */}
        <button
          onClick={() => setWishlisted((w) => !w)}
          className="absolute right-2 top-2 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full shadow-md backdrop-blur-sm transition-all active:scale-95"
          style={{
            background: "rgba(26,9,9,0.85)",
            border: "1px solid rgba(201,162,74,0.25)",
          }}
          aria-label="Wishlist"
        >
          <Heart
            className={`h-3 w-3 sm:h-4 sm:w-4 transition-colors ${wishlisted ? "fill-red-400 text-red-400" : ""}`}
            style={!wishlisted ? { color: "#C7B9AE" } : {}}
          />
        </button>

        {/* Quick View — desktop hover only */}
        {onQuickView && (
          <button
            onClick={() => onQuickView(product)}
            className="absolute left-2 top-2 hidden sm:flex h-8 w-8 items-center justify-center rounded-full shadow-md backdrop-blur-sm transition-all hover:scale-110 opacity-0 group-hover:opacity-100"
            style={{
              background: "rgba(26,9,9,0.85)",
              border: "1px solid rgba(201,162,74,0.3)",
            }}
            aria-label="Quick view"
          >
            <Eye className="h-4 w-4" style={{ color: "#C9A24A" }} />
          </button>
        )}

        {/* Category badge */}
        <div className="absolute bottom-2 left-2">
          <span
            className="rounded-full px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold backdrop-blur-sm"
            style={{
              background: "linear-gradient(135deg, rgba(201,162,74,0.9), rgba(216,181,106,0.9))",
              color: "#1A0909",
            }}
          >
            {product.categoryLabel}
          </span>
        </div>
      </div>

      {/* ── Card Content ──────────────────────────────── */}
      <div className="flex flex-1 flex-col gap-1.5 sm:gap-2 p-3 sm:p-4">

        {/* Product name */}
        <Link to="/product/$handle" params={{ handle: product.handle }}>
          <h3
            className="font-display text-sm sm:text-lg font-bold leading-snug line-clamp-2"
            style={{ color: "#F3E8D6" }}
          >
            {product.name}
          </h3>
        </Link>

        {/* Star rating */}
        <StarRating rating={product.rating} />

        {/* Description — hidden on very small cards */}
        <p className="hidden sm:block line-clamp-2 text-xs leading-relaxed" style={{ color: "#C7B9AE" }}>
          {product.description}
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-1.5 mt-1">
          <span
            className="font-display text-lg sm:text-2xl font-bold"
            style={{ background: "linear-gradient(135deg, #C9A24A, #E8C87A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
          >
            ₹{product.price}
          </span>
          <span className="text-[10px] sm:text-xs" style={{ color: "#C7B9AE" }}>{product.weight}</span>
        </div>

        {/* ── Quantity + Cart ── STACKED on mobile, ROW on desktop ── */}
        <div className="mt-auto pt-2 flex flex-col gap-2">

          {/* Quantity stepper — full width on mobile */}
          <div
            className="flex items-center justify-between rounded-full px-1"
            style={{ border: "1px solid rgba(201,162,74,0.25)", background: "rgba(201,162,74,0.06)" }}
          >
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors active:scale-95"
              style={{ minHeight: "unset", minWidth: "unset" }}
              aria-label="Decrease"
            >
              <Minus className="h-3 w-3" style={{ color: "#C9A24A" }} />
            </button>
            <span className="flex-1 text-center text-sm font-bold" style={{ color: "#F3E8D6" }}>{qty}</span>
            <button
              onClick={() => setQty((q) => q + 1)}
              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors active:scale-95"
              style={{ minHeight: "unset", minWidth: "unset" }}
              aria-label="Increase"
            >
              <Plus className="h-3 w-3" style={{ color: "#C9A24A" }} />
            </button>
          </div>

          {/* Add to Cart — full width */}
          <button
            onClick={handleAddToCart}
            className="btn-gold flex w-full items-center justify-center gap-1.5 py-2.5 text-xs sm:text-sm"
            style={{ minHeight: "40px" }}
          >
            <ShoppingCart className="h-3.5 w-3.5 flex-shrink-0" />
            <span>{added ? "Added! ✓" : "Add to Cart"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}