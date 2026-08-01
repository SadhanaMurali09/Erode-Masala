import { useEffect, useRef } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Crown } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const getTotal = useCartStore((s) => s.getTotal);
  const clearCart = useCartStore((s) => s.clearCart);
  const drawerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") closeCart(); };
    if (isOpen) document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, closeCart]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const total = getTotal();

  const handleCheckout = () => {
    closeCart();
    navigate({ to: "/checkout" });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex">
      {/* Backdrop */}
      <div
        className="flex-1 animate-fade-in"
        style={{ background: "rgba(10,3,3,0.75)", backdropFilter: "blur(6px)" }}
        onClick={closeCart}
        aria-label="Close cart"
      />

      {/* Drawer panel */}
      <div
        ref={drawerRef}
        className="relative flex h-full w-full max-w-sm sm:max-w-md flex-col shadow-2xl animate-slide-right"
        style={{
          background: "linear-gradient(180deg, #1A0909 0%, #2D0F10 100%)",
          borderLeft: "1px solid rgba(201,162,74,0.25)",
        }}
        role="dialog"
        aria-label="Shopping cart"
      >
        {/* Ornamental top line */}
        <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, #C9A24A, #E8C87A, #C9A24A, transparent)" }} />

        {/* Header */}
        <div
          className="flex items-center justify-between px-4 sm:px-5 py-4"
          style={{ borderBottom: "1px solid rgba(201,162,74,0.15)" }}
        >
          <div className="flex items-center gap-2.5">
            <Crown className="h-5 w-5" style={{ color: "#C9A24A" }} />
            <h2 className="font-display text-xl font-bold" style={{ color: "#F3E8D6" }}>Your Cart</h2>
            {items.length > 0 && (
              <span
                className="ml-1 rounded-full px-2 py-0.5 text-xs font-bold"
                style={{ background: "linear-gradient(135deg, #C9A24A, #E0C070)", color: "#1A0909" }}
              >
                {items.reduce((s, i) => s + i.quantity, 0)}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center rounded-full transition-all"
            style={{ background: "rgba(201,162,74,0.1)", border: "1px solid rgba(201,162,74,0.2)", minHeight: "unset", minWidth: "unset" }}
            aria-label="Close"
          >
            <X className="h-4 w-4" style={{ color: "#C9A24A" }} />
          </button>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div
                className="mb-5 flex h-20 w-20 items-center justify-center rounded-full"
                style={{ background: "rgba(201,162,74,0.08)", border: "1px solid rgba(201,162,74,0.2)" }}
              >
                <ShoppingBag className="h-9 w-9" style={{ color: "rgba(201,162,74,0.4)" }} />
              </div>
              <p className="font-display text-xl" style={{ color: "#F3E8D6" }}>Your cart is empty</p>
              <p className="mt-2 text-sm" style={{ color: "#C7B9AE" }}>Add some royal delicacies!</p>
              <button onClick={closeCart} className="btn-gold mt-6 text-sm px-6 py-2.5">
                Browse Products
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.productId}
                  className="flex gap-3 rounded-xl p-3 animate-fade-in"
                  style={{
                    background: "rgba(201,162,74,0.05)",
                    border: "1px solid rgba(201,162,74,0.15)",
                  }}
                >
                  {/* Thumbnail */}
                  <div
                    className="h-14 w-14 flex-shrink-0 rounded-lg flex items-center justify-center text-2xl overflow-hidden"
                    style={{ background: item.gradient }}
                  >
                    <span>{item.emoji}</span>
                  </div>

                  {/* Details */}
                  <div className="flex flex-1 flex-col gap-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to="/product/$handle"
                        params={{ handle: item.handle }}
                        onClick={closeCart}
                        className="text-sm font-semibold leading-tight line-clamp-2 transition-colors hover:text-[#C9A24A]"
                        style={{ color: "#F3E8D6" }}
                      >
                        {item.name}
                      </Link>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="flex-shrink-0 transition-all active:scale-90 p-1"
                        style={{ color: "rgba(199,185,174,0.4)", minHeight: "unset", minWidth: "unset" }}
                        aria-label="Remove"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-xs" style={{ color: "#C7B9AE" }}>{item.weight}</p>
                    <div className="flex items-center justify-between mt-1">
                      {/* Qty stepper */}
                      <div
                        className="flex items-center rounded-full"
                        style={{ border: "1px solid rgba(201,162,74,0.22)", background: "rgba(201,162,74,0.06)" }}
                      >
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full transition-colors active:scale-90"
                          style={{ minHeight: "unset", minWidth: "unset" }}
                          aria-label="Decrease"
                        >
                          <Minus className="h-3 w-3" style={{ color: "#C9A24A" }} />
                        </button>
                        <span className="w-6 text-center text-sm font-bold" style={{ color: "#F3E8D6" }}>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full transition-colors active:scale-90"
                          style={{ minHeight: "unset", minWidth: "unset" }}
                          aria-label="Increase"
                        >
                          <Plus className="h-3 w-3" style={{ color: "#C9A24A" }} />
                        </button>
                      </div>
                      {/* Item total */}
                      <span
                        className="font-display text-base font-bold"
                        style={{ background: "linear-gradient(135deg, #C9A24A, #E8C87A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
                      >
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            className="px-4 sm:px-5 py-5 space-y-3 safe-bottom"
            style={{ borderTop: "1px solid rgba(201,162,74,0.18)", background: "rgba(26,9,9,0.95)" }}
          >
            {/* Subtotal */}
            <div className="flex items-center justify-between">
              <span className="text-sm" style={{ color: "#C7B9AE" }}>
                Subtotal <span style={{ color: "rgba(199,185,174,0.5)" }}>({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
              </span>
              <span
                className="font-display text-2xl font-bold"
                style={{ background: "linear-gradient(135deg, #C9A24A, #E8C87A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
              >
                ₹{total}
              </span>
            </div>
            {total >= 499 ? (
              <p className="text-xs" style={{ color: "#22c55e" }}>🎉 You qualify for FREE delivery!</p>
            ) : (
              <p className="text-xs" style={{ color: "rgba(199,185,174,0.6)" }}>
                Add ₹{499 - total} more for free delivery
              </p>
            )}

            {/* PRIMARY: Proceed to Checkout */}
            <button
              onClick={handleCheckout}
              className="btn-gold flex w-full items-center justify-center gap-2 text-sm"
            >
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </button>

            {/* SECONDARY: Continue Shopping */}
            <button
              onClick={closeCart}
              className="flex w-full items-center justify-center gap-1.5 rounded-full py-3 text-sm font-medium transition-all active:scale-[0.98]"
              style={{ border: "1px solid rgba(201,162,74,0.25)", color: "#C9A24A", background: "rgba(201,162,74,0.04)", minHeight: "unset" }}
            >
              Continue Shopping
            </button>

            {/* Clear cart */}
            <button
              onClick={() => { clearCart(); }}
              className="w-full text-center text-xs py-1"
              style={{ color: "rgba(199,185,174,0.35)", minHeight: "unset" }}
            >
              Clear cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}