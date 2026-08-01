import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft, ShoppingBag, User, Phone, MapPin, CreditCard,
  Truck, Smartphone, MessageCircle, CheckCircle2, ChevronRight, Crown
} from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { useOrderStore, type PaymentMethod } from "@/stores/orderStore";
import { toast } from "sonner";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout | Erode Masala" },
      { name: "description", content: "Complete your Erode Masala order — enter your details and choose a payment method." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; desc: string; icon: React.ElementType; color: string }[] = [
  { id: "cod", label: "Cash on Delivery", desc: "Pay when your order arrives", icon: Truck, color: "#C9A24A" },
  { id: "upi", label: "UPI / Online Pay", desc: "Google Pay, PhonePe, Paytm, etc.", icon: Smartphone, color: "#3B82F6" },
  { id: "whatsapp", label: "WhatsApp Order", desc: "We'll confirm and collect payment via WhatsApp", icon: MessageCircle, color: "#25D366" },
];

function CheckoutPage() {
  const items = useCartStore((s) => s.items);
  const getTotal = useCartStore((s) => s.getTotal);
  const clearCart = useCartStore((s) => s.clearCart);
  const placeOrder = useOrderStore((s) => s.placeOrder);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    notes: "",
  });
  const [payment, setPayment] = useState<PaymentMethod>("cod");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const total = getTotal();

  const set = (field: string, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => { const n = { ...e }; delete n[field]; return n; });
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.customerName.trim()) errs.customerName = "Name is required";
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) errs.phone = "Enter a valid 10-digit mobile number";
    if (!form.address.trim() || form.address.trim().length < 10) errs.address = "Enter your full address";
    if (!form.city.trim()) errs.city = "City is required";
    if (!/^\d{6}$/.test(form.pincode.trim())) errs.pincode = "Enter a valid 6-digit pincode";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    if (items.length === 0) { toast.error("Your cart is empty!"); return; }

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600)); // brief UX delay

    const orderId = placeOrder({
      customerName: form.customerName.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      pincode: form.pincode.trim(),
      notes: form.notes.trim(),
      paymentMethod: payment,
      items: [...items],
      total,
    });

    // If WhatsApp — open chat
    if (payment === "whatsapp") {
      const msg = `Hello! I'd like to place an order 🛒\n\n*Order ID:* ${orderId}\n*Name:* ${form.customerName}\n*Phone:* ${form.phone}\n*Address:* ${form.address}, ${form.city} - ${form.pincode}\n\n*Items:*\n${items.map((i) => `• ${i.name} (${i.weight}) × ${i.quantity} = ₹${i.price * i.quantity}`).join("\n")}\n\n*Total: ₹${total}*\n*Payment:* WhatsApp Order`;
      window.open(`https://wa.me/919999999999?text=${encodeURIComponent(msg)}`, "_blank");
    }

    clearCart();
    setSuccess(orderId);
    setSubmitting(false);
  };

  // ── Order Success screen ────────────────────────────────
  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-16" style={{ background: "#1A0909" }}>
        <div
          className="w-full max-w-md rounded-3xl p-8 text-center animate-scale-in"
          style={{ background: "#2D0F10", border: "1px solid rgba(201,162,74,0.35)", boxShadow: "0 24px 60px rgba(0,0,0,0.6)" }}
        >
          <div className="absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #C9A24A, transparent)" }} />
          <div
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full"
            style={{ background: "rgba(201,162,74,0.12)", border: "2px solid rgba(201,162,74,0.4)" }}
          >
            <CheckCircle2 className="h-10 w-10" style={{ color: "#C9A24A" }} />
          </div>
          <h1 className="font-display text-3xl font-bold" style={{ color: "#F3E8D6" }}>Order Placed! 🎉</h1>
          <p className="mt-3 text-sm" style={{ color: "#C7B9AE" }}>
            Thank you! Your order has been received. We'll contact you soon on <strong style={{ color: "#F3E8D6" }}>{form.phone}</strong>.
          </p>
          <div
            className="mt-6 rounded-xl px-5 py-4"
            style={{ background: "rgba(201,162,74,0.08)", border: "1px solid rgba(201,162,74,0.2)" }}
          >
            <p className="text-[10px] uppercase tracking-widest" style={{ color: "#C9A24A" }}>Order ID</p>
            <p className="mt-1 font-mono text-lg font-bold" style={{ color: "#F3E8D6" }}>{success}</p>
          </div>
          <div className="mt-8 flex flex-col gap-3">
            <Link to="/" className="btn-gold flex items-center justify-center gap-2">
              <Crown className="h-4 w-4" /> Continue Shopping
            </Link>
            {payment === "upi" && (
              <p className="text-xs" style={{ color: "#C7B9AE" }}>Our team will share UPI details on your phone number shortly.</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── Empty cart guard ────────────────────────────────────
  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-5 px-4 text-center">
        <ShoppingBag className="h-14 w-14" style={{ color: "rgba(201,162,74,0.3)" }} />
        <h1 className="font-display text-2xl" style={{ color: "#F3E8D6" }}>Your cart is empty</h1>
        <Link to="/" className="btn-gold">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "#1A0909" }}>
      {/* Header bar */}
      <div style={{ background: "rgba(45,15,16,0.8)", borderBottom: "1px solid rgba(201,162,74,0.15)" }}>
        <div className="mx-auto max-w-4xl px-4 py-3 flex items-center gap-3">
          <Link to="/" className="flex items-center gap-1.5 text-sm transition-colors" style={{ color: "#C7B9AE", minHeight: "unset", minWidth: "unset" }}>
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
          <span style={{ color: "rgba(201,162,74,0.3)" }}>›</span>
          <span className="text-sm font-semibold" style={{ color: "#F3E8D6" }}>Checkout</span>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
        <h1 className="font-display text-2xl sm:text-3xl font-bold mb-8" style={{ color: "#F3E8D6" }}>
          Complete Your Order
        </h1>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid gap-6 lg:grid-cols-5">
            {/* ── LEFT: Form ───────────────────────────── */}
            <div className="lg:col-span-3 space-y-5">

              {/* Customer Details */}
              <div
                className="rounded-2xl p-5 sm:p-6"
                style={{ background: "#2D0F10", border: "1px solid rgba(201,162,74,0.2)" }}
              >
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full" style={{ background: "rgba(201,162,74,0.12)", border: "1px solid rgba(201,162,74,0.3)" }}>
                    <User className="h-4 w-4" style={{ color: "#C9A24A" }} />
                  </div>
                  <h2 className="font-display text-lg font-bold" style={{ color: "#F3E8D6" }}>Your Details</h2>
                </div>

                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "#C9A24A", letterSpacing: "0.05em" }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={form.customerName}
                      onChange={(e) => set("customerName", e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all"
                      style={{
                        background: "#1A0909",
                        border: `1px solid ${errors.customerName ? "#c0392b" : "rgba(201,162,74,0.25)"}`,
                        color: "#F3E8D6",
                        fontFamily: "Poppins, sans-serif",
                      }}
                    />
                    {errors.customerName && <p className="mt-1 text-xs text-red-400">{errors.customerName}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "#C9A24A", letterSpacing: "0.05em" }}>
                      Mobile Number *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium" style={{ color: "#C7B9AE" }}>+91</span>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => set("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
                        placeholder="10-digit mobile number"
                        inputMode="numeric"
                        className="w-full rounded-xl pl-12 pr-4 py-3 text-sm outline-none transition-all"
                        style={{
                          background: "#1A0909",
                          border: `1px solid ${errors.phone ? "#c0392b" : "rgba(201,162,74,0.25)"}`,
                          color: "#F3E8D6",
                          fontFamily: "Poppins, sans-serif",
                        }}
                      />
                    </div>
                    {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div
                className="rounded-2xl p-5 sm:p-6"
                style={{ background: "#2D0F10", border: "1px solid rgba(201,162,74,0.2)" }}
              >
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full" style={{ background: "rgba(201,162,74,0.12)", border: "1px solid rgba(201,162,74,0.3)" }}>
                    <MapPin className="h-4 w-4" style={{ color: "#C9A24A" }} />
                  </div>
                  <h2 className="font-display text-lg font-bold" style={{ color: "#F3E8D6" }}>Delivery Address</h2>
                </div>

                <div className="space-y-4">
                  {/* Address */}
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "#C9A24A", letterSpacing: "0.05em" }}>
                      Full Address *
                    </label>
                    <textarea
                      value={form.address}
                      onChange={(e) => set("address", e.target.value)}
                      placeholder="House no., Street, Area, Landmark..."
                      rows={3}
                      className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all resize-none"
                      style={{
                        background: "#1A0909",
                        border: `1px solid ${errors.address ? "#c0392b" : "rgba(201,162,74,0.25)"}`,
                        color: "#F3E8D6",
                        fontFamily: "Poppins, sans-serif",
                      }}
                    />
                    {errors.address && <p className="mt-1 text-xs text-red-400">{errors.address}</p>}
                  </div>

                  {/* City + Pincode side by side */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: "#C9A24A", letterSpacing: "0.05em" }}>City *</label>
                      <input
                        type="text"
                        value={form.city}
                        onChange={(e) => set("city", e.target.value)}
                        placeholder="City"
                        className="w-full rounded-xl px-4 py-3 text-sm outline-none"
                        style={{
                          background: "#1A0909",
                          border: `1px solid ${errors.city ? "#c0392b" : "rgba(201,162,74,0.25)"}`,
                          color: "#F3E8D6",
                          fontFamily: "Poppins, sans-serif",
                        }}
                      />
                      {errors.city && <p className="mt-1 text-xs text-red-400">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: "#C9A24A", letterSpacing: "0.05em" }}>Pincode *</label>
                      <input
                        type="text"
                        value={form.pincode}
                        onChange={(e) => set("pincode", e.target.value.replace(/\D/g, "").slice(0, 6))}
                        placeholder="6-digit"
                        inputMode="numeric"
                        className="w-full rounded-xl px-4 py-3 text-sm outline-none"
                        style={{
                          background: "#1A0909",
                          border: `1px solid ${errors.pincode ? "#c0392b" : "rgba(201,162,74,0.25)"}`,
                          color: "#F3E8D6",
                          fontFamily: "Poppins, sans-serif",
                        }}
                      />
                      {errors.pincode && <p className="mt-1 text-xs text-red-400">{errors.pincode}</p>}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "#C9A24A", letterSpacing: "0.05em" }}>
                      Order Notes (optional)
                    </label>
                    <input
                      type="text"
                      value={form.notes}
                      onChange={(e) => set("notes", e.target.value)}
                      placeholder="Any special instructions..."
                      className="w-full rounded-xl px-4 py-3 text-sm outline-none"
                      style={{
                        background: "#1A0909",
                        border: "1px solid rgba(201,162,74,0.2)",
                        color: "#F3E8D6",
                        fontFamily: "Poppins, sans-serif",
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div
                className="rounded-2xl p-5 sm:p-6"
                style={{ background: "#2D0F10", border: "1px solid rgba(201,162,74,0.2)" }}
              >
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full" style={{ background: "rgba(201,162,74,0.12)", border: "1px solid rgba(201,162,74,0.3)" }}>
                    <CreditCard className="h-4 w-4" style={{ color: "#C9A24A" }} />
                  </div>
                  <h2 className="font-display text-lg font-bold" style={{ color: "#F3E8D6" }}>Payment Method</h2>
                </div>

                <div className="space-y-3">
                  {PAYMENT_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const selected = payment === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPayment(opt.id)}
                        className="flex w-full items-center gap-4 rounded-xl p-4 text-left transition-all active:scale-[0.98]"
                        style={{
                          background: selected ? "rgba(201,162,74,0.1)" : "rgba(201,162,74,0.03)",
                          border: `2px solid ${selected ? "#C9A24A" : "rgba(201,162,74,0.18)"}`,
                          boxShadow: selected ? "0 0 16px rgba(201,162,74,0.15)" : "none",
                          minHeight: "unset",
                        }}
                      >
                        <div
                          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl"
                          style={{ background: `${opt.color}22`, border: `1px solid ${opt.color}55` }}
                        >
                          <Icon className="h-5 w-5" style={{ color: opt.color }} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold" style={{ color: "#F3E8D6", fontFamily: "Poppins, sans-serif" }}>{opt.label}</p>
                          <p className="text-xs mt-0.5" style={{ color: "#C7B9AE" }}>{opt.desc}</p>
                        </div>
                        <div
                          className="h-5 w-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                          style={{
                            borderColor: selected ? "#C9A24A" : "rgba(201,162,74,0.3)",
                            background: selected ? "#C9A24A" : "transparent",
                          }}
                        >
                          {selected && <div className="h-2 w-2 rounded-full bg-[#1A0909]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ── RIGHT: Order Summary ──────────────────── */}
            <div className="lg:col-span-2">
              <div
                className="rounded-2xl p-5 sm:p-6 sticky top-24"
                style={{ background: "#2D0F10", border: "1px solid rgba(201,162,74,0.2)" }}
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <ShoppingBag className="h-5 w-5" style={{ color: "#C9A24A" }} />
                  <h2 className="font-display text-lg font-bold" style={{ color: "#F3E8D6" }}>
                    Order Summary
                  </h2>
                </div>

                {/* Items */}
                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div key={item.productId} className="flex items-center gap-3">
                      <div
                        className="h-11 w-11 flex-shrink-0 rounded-lg flex items-center justify-center text-xl overflow-hidden"
                        style={{ background: item.gradient }}
                      >
                        <span>{item.emoji}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold truncate" style={{ color: "#F3E8D6" }}>{item.name}</p>
                        <p className="text-[10px]" style={{ color: "#C7B9AE" }}>{item.weight} × {item.quantity}</p>
                      </div>
                      <p className="text-sm font-bold flex-shrink-0" style={{ color: "#C9A24A" }}>₹{item.price * item.quantity}</p>
                    </div>
                  ))}
                </div>

                {/* Divider */}
                <div className="my-4 h-px" style={{ background: "linear-gradient(90deg, rgba(201,162,74,0.4), transparent)" }} />

                {/* Totals */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span style={{ color: "#C7B9AE" }}>Subtotal</span>
                    <span style={{ color: "#F3E8D6" }}>₹{total}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "#C7B9AE" }}>Delivery</span>
                    <span style={{ color: total >= 499 ? "#22c55e" : "#F3E8D6" }}>
                      {total >= 499 ? "FREE 🎉" : "₹40"}
                    </span>
                  </div>
                  {total < 499 && (
                    <p className="text-[10px]" style={{ color: "rgba(199,185,174,0.6)" }}>
                      Add ₹{499 - total} more for free delivery
                    </p>
                  )}
                </div>

                <div className="my-4 h-px" style={{ background: "linear-gradient(90deg, rgba(201,162,74,0.4), transparent)" }} />

                <div className="flex justify-between items-center mb-5">
                  <span className="text-sm font-semibold" style={{ color: "#F3E8D6" }}>Total</span>
                  <span
                    className="font-display text-2xl font-bold"
                    style={{ background: "linear-gradient(135deg, #C9A24A, #E8C87A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
                  >
                    ₹{total >= 499 ? total : total + 40}
                  </span>
                </div>

                {/* Place Order */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gold flex w-full items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <div className="h-4 w-4 rounded-full border-2 border-[#1A0909] border-t-transparent animate-spin" />
                      Placing Order...
                    </>
                  ) : (
                    <>
                      Place Order <ChevronRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                <p className="mt-3 text-center text-[10px]" style={{ color: "rgba(199,185,174,0.5)" }}>
                  🔒 Your details are safe with us
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
