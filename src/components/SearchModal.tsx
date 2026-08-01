import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Search, X, ArrowRight } from "lucide-react";
import { searchProducts } from "@/lib/products";
import type { LocalProduct } from "@/lib/products";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<LocalProduct[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setResults([]);
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    if (query.trim().length >= 1) {
      setResults(searchProducts(query).slice(0, 8));
    } else {
      setResults([]);
    }
  }, [query]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center pt-20 px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 animate-fade-in"
        style={{ background: "rgba(10,3,3,0.82)", backdropFilter: "blur(8px)" }}
        onClick={onClose}
      />

      {/* Search panel */}
      <div className="relative w-full max-w-2xl animate-scale-in">
        {/* Input */}
        <div
          className="flex items-center gap-3 rounded-2xl px-5 py-4 shadow-2xl"
          style={{
            background: "#2D0F10",
            border: "1px solid rgba(201,162,74,0.35)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(201,162,74,0.08)",
          }}
        >
          <Search className="h-5 w-5 shrink-0" style={{ color: "#C9A24A" }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search spices, masalas, pickles..."
            className="flex-1 bg-transparent text-base outline-none"
            style={{ color: "#F3E8D6", fontFamily: "Poppins, sans-serif" }}
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="flex h-6 w-6 items-center justify-center rounded-full transition-all hover:scale-110"
              style={{ background: "rgba(201,162,74,0.1)", border: "1px solid rgba(201,162,74,0.3)" }}
            >
              <X className="h-3 w-3" style={{ color: "#C9A24A" }} />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs transition-colors rounded px-1.5 py-0.5"
            style={{ color: "rgba(199,185,174,0.5)", border: "1px solid rgba(201,162,74,0.2)", fontFamily: "Poppins, sans-serif" }}
          >
            ESC
          </button>
        </div>

        {/* Results */}
        {results.length > 0 && (
          <div
            className="mt-2 overflow-hidden rounded-2xl shadow-2xl"
            style={{ background: "#2D0F10", border: "1px solid rgba(201,162,74,0.25)" }}
          >
            {results.map((product, i) => (
              <Link
                key={product.id}
                to="/product/$handle"
                params={{ handle: product.handle }}
                onClick={onClose}
                className="flex items-center gap-4 px-5 py-3.5 transition-colors"
                style={{
                  borderBottom: i < results.length - 1 ? "1px solid rgba(201,162,74,0.1)" : "none",
                }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(201,162,74,0.06)"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}
              >
                {/* Mini product visual */}
                <div
                  className="h-12 w-12 flex-shrink-0 rounded-xl flex items-center justify-center text-xl overflow-hidden"
                  style={product.imageSrc ? {} : { background: product.gradient }}
                >
                  {product.imageSrc ? (
                    <img src={product.imageSrc} alt={product.name} className="h-full w-full object-cover" />
                  ) : (
                    <span>{product.emoji}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate" style={{ color: "#F3E8D6", fontFamily: "Poppins, sans-serif" }}>
                    {product.name}
                  </p>
                  <p className="text-xs" style={{ color: "#C7B9AE" }}>{product.categoryLabel} • {product.weight}</p>
                </div>
                <div className="text-right shrink-0">
                  <p
                    className="font-bold text-sm"
                    style={{ background: "linear-gradient(135deg, #C9A24A, #E8C87A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
                  >
                    ₹{product.price}
                  </p>
                  <ArrowRight className="h-3.5 w-3.5 ml-auto mt-0.5" style={{ color: "rgba(201,162,74,0.4)" }} />
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* No results */}
        {query.trim().length >= 2 && results.length === 0 && (
          <div
            className="mt-2 rounded-2xl p-6 text-center shadow-2xl"
            style={{ background: "#2D0F10", border: "1px solid rgba(201,162,74,0.2)" }}
          >
            <p style={{ color: "#C7B9AE" }}>No products found for "<strong style={{ color: "#F3E8D6" }}>{query}</strong>"</p>
            <p className="text-xs mt-1" style={{ color: "rgba(199,185,174,0.5)" }}>Try "chilli", "pickle", "podi", or "health"</p>
          </div>
        )}

        {/* Suggestions when empty */}
        {!query && (
          <div
            className="mt-2 rounded-2xl p-5 shadow-2xl"
            style={{ background: "#2D0F10", border: "1px solid rgba(201,162,74,0.2)" }}
          >
            <p
              className="text-[10px] tracking-[0.2em] uppercase font-medium mb-4"
              style={{ color: "#C9A24A" }}
            >
              Popular searches
            </p>
            <div className="flex flex-wrap gap-2">
              {["Sambar Powder", "Idli Podi", "Garlic Pickle", "Biryani Masala", "Hair Oil", "Ragi Health Mix"].map((s) => (
                <button
                  key={s}
                  onClick={() => setQuery(s)}
                  className="rounded-full px-3.5 py-1.5 text-xs font-medium transition-all hover:scale-105"
                  style={{
                    border: "1px solid rgba(201,162,74,0.25)",
                    color: "#C7B9AE",
                    background: "rgba(201,162,74,0.05)",
                    fontFamily: "Poppins, sans-serif",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = "#C9A24A";
                    (e.currentTarget as HTMLElement).style.color = "#C9A24A";
                    (e.currentTarget as HTMLElement).style.background = "rgba(201,162,74,0.1)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,162,74,0.25)";
                    (e.currentTarget as HTMLElement).style.color = "#C7B9AE";
                    (e.currentTarget as HTMLElement).style.background = "rgba(201,162,74,0.05)";
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
