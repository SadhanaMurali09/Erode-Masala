import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import {
  Lock, Eye, EyeOff, ShieldCheck, Crown,
  Package, Phone, MapPin, ChevronDown, ChevronUp,
  Trash2, ToggleLeft, ToggleRight, Search, ShoppingBag,
  ClipboardList, LayoutGrid
} from "lucide-react";
import { toast } from "sonner";
import { useOrderStore, type OrderStatus } from "@/stores/orderStore";
import { useProductAdminStore } from "@/stores/productAdminStore";
import { PRODUCTS, CATEGORIES } from "@/lib/products";

/* ── Meta ────────────────────────────────────────────────── */
export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Panel | Erode Masala" },
      { name: "description", content: "Erode Masala admin panel — manage orders and products." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

/* ── Constants ───────────────────────────────────────────── */
const ADMIN_PASSWORD = "erode@2025";
const SESSION_KEY = "em_admin_auth";

const STATUS_COLORS: Record<OrderStatus, { bg: string; color: string; label: string }> = {
  new:       { bg: "rgba(201,162,74,0.15)",  color: "#C9A24A", label: "New" },
  confirmed: { bg: "rgba(59,130,246,0.15)",  color: "#60a5fa", label: "Confirmed" },
  shipped:   { bg: "rgba(139,92,246,0.15)",  color: "#a78bfa", label: "Shipped" },
  delivered: { bg: "rgba(34,197,94,0.15)",   color: "#4ade80", label: "Delivered" },
  cancelled: { bg: "rgba(239,68,68,0.15)",   color: "#f87171", label: "Cancelled" },
};

const PAYMENT_LABELS: Record<string, string> = {
  cod: "💵 Cash on Delivery",
  upi: "📱 UPI / Online",
  whatsapp: "💬 WhatsApp",
};

/* ── Login ───────────────────────────────────────────────── */
function AdminLogin({ onSuccess }: { onSuccess: () => void }) {
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [shake, setShake] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { setTimeout(() => inputRef.current?.focus(), 100); }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "1");
      onSuccess();
    } else {
      setError("Wrong password. Try again.");
      setShake(true);
      setPw("");
      setTimeout(() => setShake(false), 600);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "#1A0909" }}>
      <div className={`relative w-full max-w-sm ${shake ? "animate-[shake_0.5s_ease]" : ""}`}>
        <div
          className="rounded-3xl p-8 shadow-2xl"
          style={{ background: "#2D0F10", border: "1px solid rgba(201,162,74,0.3)", boxShadow: "0 24px 60px rgba(0,0,0,0.6), 0 0 30px rgba(201,162,74,0.08)" }}
        >
          <div className="absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #C9A24A, transparent)" }} />

          <div
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl"
            style={{ background: "linear-gradient(135deg, #C9A24A, #E0C070)", boxShadow: "0 8px 24px rgba(201,162,74,0.4)" }}
          >
            <Lock className="h-7 w-7" style={{ color: "#1A0909" }} />
          </div>

          <h1 className="font-display text-2xl font-bold text-center" style={{ color: "#F3E8D6" }}>Admin Access</h1>
          <p className="mt-1 text-sm text-center" style={{ color: "#C7B9AE" }}>Erode Masala · Control Panel</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="relative">
              <input
                ref={inputRef}
                type={show ? "text" : "password"}
                value={pw}
                onChange={(e) => { setPw(e.target.value); setError(""); }}
                placeholder="Enter password"
                className="w-full rounded-xl px-4 py-3 pr-12 text-sm outline-none"
                style={{ background: "#1A0909", border: "1px solid rgba(201,162,74,0.25)", color: "#F3E8D6", fontFamily: "Poppins, sans-serif" }}
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                style={{ color: "#C7B9AE", minHeight: "unset", minWidth: "unset" }}
              >
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {error && <p className="text-xs text-red-400 text-center animate-fade-in">{error}</p>}

            <button type="submit" className="btn-gold w-full flex items-center justify-center gap-2">
              <ShieldCheck className="h-4 w-4" /> Login to Admin
            </button>
          </form>

          <p className="mt-4 text-center text-[11px]" style={{ color: "rgba(255,255,255,0.15)" }}>
            Erode Masala • Authorised Access Only
          </p>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%       { transform: translateX(-10px); }
          40%       { transform: translateX(10px); }
          60%       { transform: translateX(-8px); }
          80%       { transform: translateX(8px); }
        }
      `}</style>
    </div>
  );
}

/* ── Order Card ──────────────────────────────────────────── */
function OrderCard({ order }: { order: ReturnType<typeof useOrderStore.getState>["orders"][number] }) {
  const updateStatus = useOrderStore((s) => s.updateStatus);
  const deleteOrder = useOrderStore((s) => s.deleteOrder);
  const [expanded, setExpanded] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const sc = STATUS_COLORS[order.status];

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: "#2D0F10", border: "1px solid rgba(201,162,74,0.2)" }}>
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 p-4 sm:p-5">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="font-mono text-xs font-bold" style={{ color: "#C9A24A" }}>{order.id}</span>
            <span className="rounded-full px-2.5 py-0.5 text-[10px] font-bold" style={{ background: sc.bg, color: sc.color }}>
              {sc.label}
            </span>
          </div>
          <h3 className="font-display text-base font-bold" style={{ color: "#F3E8D6" }}>{order.customerName}</h3>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
            <p className="flex items-center gap-1 text-xs" style={{ color: "#C7B9AE" }}>
              <Phone className="h-3 w-3" style={{ color: "#C9A24A" }} /> +91 {order.phone}
            </p>
            <p className="flex items-center gap-1 text-xs" style={{ color: "#C7B9AE" }}>
              <MapPin className="h-3 w-3" style={{ color: "#C9A24A" }} /> {order.city} - {order.pincode}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
            <p className="text-xs" style={{ color: "#C7B9AE" }}>{PAYMENT_LABELS[order.paymentMethod]}</p>
            <p className="text-xs" style={{ color: "rgba(199,185,174,0.5)" }}>
              {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span
            className="font-display text-xl font-bold"
            style={{ background: "linear-gradient(135deg, #C9A24A, #E8C87A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
          >
            ₹{order.total}
          </span>
          <p className="text-[10px]" style={{ color: "rgba(199,185,174,0.5)" }}>{order.items.length} item(s)</p>
        </div>
      </div>

      {/* Actions bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3"
        style={{ borderTop: "1px solid rgba(201,162,74,0.12)", background: "rgba(26,9,9,0.5)" }}
      >
        <select
          value={order.status}
          onChange={(e) => { updateStatus(order.id, e.target.value as OrderStatus); toast.success("Status updated"); }}
          className="rounded-lg px-3 py-1.5 text-xs font-semibold outline-none cursor-pointer"
          style={{ background: "#1A0909", border: "1px solid rgba(201,162,74,0.25)", color: sc.color, fontFamily: "Poppins, sans-serif" }}
        >
          {Object.entries(STATUS_COLORS).map(([key, val]) => (
            <option key={key} value={key}>{val.label}</option>
          ))}
        </select>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setExpanded((o) => !o)}
            className="flex items-center gap-1 text-xs"
            style={{ color: "#C9A24A", minHeight: "unset", minWidth: "unset" }}
          >
            {expanded ? <><ChevronUp className="h-3.5 w-3.5" /> Hide</> : <><ChevronDown className="h-3.5 w-3.5" /> Details</>}
          </button>

          <a
            href={`https://wa.me/91${order.phone}?text=${encodeURIComponent(`Hello ${order.customerName}! Your Erode Masala order ${order.id} update:`)}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-white"
            style={{ background: "#25D366", minHeight: "unset", minWidth: "unset" }}
          >
            WhatsApp
          </a>

          {/* Delete — 2-step inline confirm */}
          {confirmDelete ? (
            <div className="flex items-center gap-1.5 animate-fade-in">
              <span className="text-xs" style={{ color: "#f87171" }}>Delete?</span>
              <button
                onClick={() => { deleteOrder(order.id); toast.success("Order deleted"); }}
                className="rounded-lg px-3 py-1 text-xs font-bold"
                style={{ background: "rgba(239,68,68,0.2)", color: "#f87171", border: "1px solid rgba(239,68,68,0.4)", minHeight: "unset", minWidth: "unset" }}
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setConfirmDelete(false)}
                className="rounded-lg px-3 py-1 text-xs font-semibold"
                style={{ background: "rgba(201,162,74,0.08)", color: "#C7B9AE", border: "1px solid rgba(201,162,74,0.2)", minHeight: "unset", minWidth: "unset" }}
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setConfirmDelete(true)}
              className="flex h-7 w-7 items-center justify-center rounded-lg"
              style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)", color: "#f87171", minHeight: "unset", minWidth: "unset" }}
              aria-label="Delete order"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Expanded details */}
      {expanded && (
        <div className="px-4 sm:px-5 py-4 space-y-4" style={{ borderTop: "1px solid rgba(201,162,74,0.1)" }}>
          <div>
            <p className="text-[10px] uppercase tracking-widest mb-2" style={{ color: "#C9A24A" }}>Delivery Address</p>
            <p className="text-sm" style={{ color: "#F3E8D6" }}>{order.address}</p>
            <p className="text-sm" style={{ color: "#C7B9AE" }}>{order.city} — {order.pincode}</p>
            {order.notes && <p className="mt-1 text-xs italic" style={{ color: "rgba(199,185,174,0.6)" }}>Note: {order.notes}</p>}
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest mb-2" style={{ color: "#C9A24A" }}>Items Ordered</p>
            <div className="space-y-2">
              {order.items.map((item) => (
                <div key={item.productId} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0" style={{ background: item.gradient }}>
                      {item.emoji}
                    </div>
                    <div>
                      <p className="text-sm font-medium" style={{ color: "#F3E8D6" }}>{item.name}</p>
                      <p className="text-[10px]" style={{ color: "#C7B9AE" }}>{item.weight} × {item.quantity}</p>
                    </div>
                  </div>
                  <p className="text-sm font-bold" style={{ color: "#C9A24A" }}>₹{item.price * item.quantity}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Orders Tab ──────────────────────────────────────────── */
function OrdersTab() {
  const orders = useOrderStore((s) => s.orders);
  const [filter, setFilter] = useState<OrderStatus | "all">("all");

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
        {([["all", "All"], ...Object.entries(STATUS_COLORS).map(([k, v]) => [k, v.label])] as [string, string][]).map(([key, label]) => {
          const count = key === "all" ? orders.length : orders.filter((o) => o.status === key).length;
          const sc = key !== "all" ? STATUS_COLORS[key as OrderStatus] : null;
          return (
            <button
              key={key}
              onClick={() => setFilter(key as OrderStatus | "all")}
              className="rounded-xl p-3 text-left transition-all"
              style={{
                background: filter === key ? "rgba(201,162,74,0.12)" : "rgba(201,162,74,0.04)",
                border: `1px solid ${filter === key ? "rgba(201,162,74,0.5)" : "rgba(201,162,74,0.15)"}`,
                minHeight: "unset",
              }}
            >
              <p className="font-display text-xl font-bold" style={{ color: sc ? sc.color : "#C9A24A" }}>{count}</p>
              <p className="text-[10px] uppercase tracking-wider mt-0.5" style={{ color: "#C7B9AE" }}>{label}</p>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl p-16 text-center" style={{ background: "#2D0F10", border: "1px solid rgba(201,162,74,0.15)" }}>
          <ClipboardList className="h-12 w-12 mx-auto mb-4" style={{ color: "rgba(201,162,74,0.3)" }} />
          <p className="font-display text-xl" style={{ color: "#F3E8D6" }}>
            {filter === "all" ? "No orders yet" : `No ${STATUS_COLORS[filter as OrderStatus]?.label} orders`}
          </p>
          <p className="text-sm mt-2" style={{ color: "#C7B9AE" }}>
            Customer orders will appear here once placed.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => <OrderCard key={order.id} order={order} />)}
        </div>
      )}
    </div>
  );
}

/* ── Products Tab ────────────────────────────────────────── */
function ProductsTab() {
  const hiddenIds = useProductAdminStore((s) => s.hiddenIds);
  const hideProduct = useProductAdminStore((s) => s.hideProduct);
  const showProduct = useProductAdminStore((s) => s.showProduct);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");

  const filtered = PRODUCTS.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.categoryLabel.toLowerCase().includes(search.toLowerCase());
    const matchCat = catFilter === "all" || p.category === catFilter;
    return matchSearch && matchCat;
  });

  const hiddenCount = hiddenIds.length;

  return (
    <div>
      {/* Header stats */}
      <div className="flex flex-wrap items-center gap-4 mb-5">
        <div className="rounded-xl px-4 py-3" style={{ background: "rgba(201,162,74,0.08)", border: "1px solid rgba(201,162,74,0.2)" }}>
          <p className="font-display text-2xl font-bold" style={{ color: "#C9A24A" }}>{PRODUCTS.length - hiddenCount}</p>
          <p className="text-[10px] uppercase tracking-wider" style={{ color: "#C7B9AE" }}>Visible</p>
        </div>
        <div className="rounded-xl px-4 py-3" style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}>
          <p className="font-display text-2xl font-bold" style={{ color: "#f87171" }}>{hiddenCount}</p>
          <p className="text-[10px] uppercase tracking-wider" style={{ color: "#C7B9AE" }}>Hidden</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: "rgba(199,185,174,0.5)" }} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl pl-9 pr-4 py-2.5 text-sm outline-none"
            style={{ background: "#1A0909", border: "1px solid rgba(201,162,74,0.2)", color: "#F3E8D6", fontFamily: "Poppins, sans-serif" }}
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="rounded-xl px-3 py-2.5 text-sm outline-none cursor-pointer"
          style={{ background: "#1A0909", border: "1px solid rgba(201,162,74,0.2)", color: "#C7B9AE", fontFamily: "Poppins, sans-serif" }}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>{c.label}</option>
          ))}
        </select>
      </div>

      {/* Product list */}
      <div className="space-y-2">
        {filtered.map((product) => {
          const hidden = hiddenIds.includes(product.id);
          return (
            <div
              key={product.id}
              className="flex items-center gap-3 rounded-xl p-3 sm:p-4 transition-all"
              style={{
                background: hidden ? "rgba(239,68,68,0.04)" : "rgba(201,162,74,0.04)",
                border: `1px solid ${hidden ? "rgba(239,68,68,0.2)" : "rgba(201,162,74,0.15)"}`,
                opacity: hidden ? 0.65 : 1,
              }}
            >
              {/* Emoji thumbnail */}
              <div
                className="h-12 w-12 flex-shrink-0 rounded-xl flex items-center justify-center text-2xl"
                style={{ background: product.gradient }}
              >
                {product.emoji}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold truncate" style={{ color: hidden ? "rgba(243,232,214,0.5)" : "#F3E8D6" }}>
                    {product.name}
                  </p>
                  {hidden && (
                    <span className="rounded-full px-2 py-0.5 text-[9px] font-bold" style={{ background: "rgba(239,68,68,0.15)", color: "#f87171" }}>
                      HIDDEN
                    </span>
                  )}
                  {product.featured && !hidden && (
                    <span className="rounded-full px-2 py-0.5 text-[9px] font-bold" style={{ background: "rgba(201,162,74,0.15)", color: "#C9A24A" }}>
                      FEATURED
                    </span>
                  )}
                </div>
                <p className="text-xs mt-0.5" style={{ color: "rgba(199,185,174,0.6)" }}>
                  {product.categoryLabel} · {product.weight} · ₹{product.price}
                </p>
              </div>

              {/* Toggle visibility */}
              <button
                onClick={() => {
                  if (hidden) {
                    showProduct(product.id);
                    toast.success(`"${product.name}" is now visible`);
                  } else {
                    hideProduct(product.id);
                    toast.success(`"${product.name}" hidden from storefront`);
                  }
                }}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-all active:scale-95 flex-shrink-0"
                style={{
                  background: hidden ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)",
                  border: `1px solid ${hidden ? "rgba(34,197,94,0.3)" : "rgba(239,68,68,0.3)"}`,
                  color: hidden ? "#4ade80" : "#f87171",
                  minHeight: "unset",
                  minWidth: "unset",
                }}
              >
                {hidden ? (
                  <><ToggleRight className="h-4 w-4" /> Show</>
                ) : (
                  <><ToggleLeft className="h-4 w-4" /> Hide</>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Dashboard ───────────────────────────────────────────── */
function AdminDashboard() {
  const [tab, setTab] = useState<"orders" | "products">("orders");
  const orders = useOrderStore((s) => s.orders);
  const newOrders = orders.filter((o) => o.status === "new").length;

  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.reload();
  };

  return (
    <div className="min-h-screen" style={{ background: "#1A0909" }}>
      {/* Top bar */}
      <div style={{ background: "rgba(45,15,16,0.95)", borderBottom: "1px solid rgba(201,162,74,0.2)", backdropFilter: "blur(20px)", position: "sticky", top: 0, zIndex: 50 }}>
        <div className="mx-auto max-w-5xl px-4 sm:px-6 flex items-center justify-between py-3">
          <div className="flex items-center gap-2.5">
            <Crown className="h-5 w-5" style={{ color: "#C9A24A" }} />
            <span className="font-display text-base font-bold" style={{ color: "#F3E8D6" }}>Admin Panel</span>
          </div>
          <button
            onClick={logout}
            className="text-xs px-3 py-1.5 rounded-full transition-all"
            style={{ border: "1px solid rgba(201,162,74,0.25)", color: "#C7B9AE", minHeight: "unset", minWidth: "unset" }}
          >
            Logout
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-10">
        {/* Tab switcher */}
        <div
          className="flex rounded-2xl p-1 mb-8 w-full max-w-xs"
          style={{ background: "#2D0F10", border: "1px solid rgba(201,162,74,0.2)" }}
        >
          <button
            onClick={() => setTab("orders")}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all relative"
            style={{
              background: tab === "orders" ? "linear-gradient(135deg, #C9A24A, #E0C070)" : "transparent",
              color: tab === "orders" ? "#1A0909" : "#C7B9AE",
              minHeight: "unset",
            }}
          >
            <ClipboardList className="h-4 w-4" />
            Orders
            {newOrders > 0 && (
              <span
                className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold"
                style={{ background: "#c0392b", color: "white" }}
              >
                {newOrders}
              </span>
            )}
          </button>
          <button
            onClick={() => setTab("products")}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all"
            style={{
              background: tab === "products" ? "linear-gradient(135deg, #C9A24A, #E0C070)" : "transparent",
              color: tab === "products" ? "#1A0909" : "#C7B9AE",
              minHeight: "unset",
            }}
          >
            <LayoutGrid className="h-4 w-4" />
            Products
          </button>
        </div>

        {/* Tab content */}
        {tab === "orders" ? <OrdersTab /> : <ProductsTab />}
      </div>
    </div>
  );
}

/* ── Root Page ───────────────────────────────────────────── */
function AdminPage() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(SESSION_KEY) === "1");
  if (!authed) return <AdminLogin onSuccess={() => setAuthed(true)} />;
  return <AdminDashboard />;
}