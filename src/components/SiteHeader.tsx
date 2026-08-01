import { useState, useCallback, useEffect } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ShoppingCart, Search, Menu, X, Crown, ChevronDown } from "lucide-react";
import crest from "@/assets/erode-crest.png";
import { useCartStore } from "@/stores/cartStore";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchModal } from "@/components/SearchModal";

type CategorySlug = "spices-masalas" | "pickles" | "flours" | "podi-varieties" | "health-mix" | "hair-body-care";

type NavItem =
  | { label: string; type: "home" }
  | { label: string; type: "category"; slug: CategorySlug }
  | { label: string; type: "hash"; hash: string }
  | { label: string; type: "page"; to: "/price-list" | "/admin" };

// Primary nav (always visible on desktop)
const PRIMARY_NAV: NavItem[] = [
  { label: "Home", type: "home" },
  { label: "About", type: "hash", hash: "about" },
  { label: "Contact", type: "hash", hash: "contact" },
  { label: "Price List", type: "page", to: "/price-list" },
];

// Category nav items (inside "Shop" dropdown)
const CATEGORY_ITEMS: { label: string; slug: CategorySlug; emoji: string }[] = [
  { label: "Spices & Masalas", slug: "spices-masalas", emoji: "🌶️" },
  { label: "Pickles", slug: "pickles", emoji: "🫙" },
  { label: "Flours", slug: "flours", emoji: "🌾" },
  { label: "Podi Varieties", slug: "podi-varieties", emoji: "🍚" },
  { label: "Health Mix", slug: "health-mix", emoji: "💪" },
  { label: "Hair & Body Care", slug: "hair-body-care", emoji: "🌺" },
];

// All items for mobile menu
const ALL_MOBILE_ITEMS: NavItem[] = [
  { label: "Home", type: "home" },
  { label: "Spices & Masalas", type: "category", slug: "spices-masalas" },
  { label: "Pickles", type: "category", slug: "pickles" },
  { label: "Flours", type: "category", slug: "flours" },
  { label: "Podi Varieties", type: "category", slug: "podi-varieties" },
  { label: "Health Mix", type: "category", slug: "health-mix" },
  { label: "Hair & Body Care", type: "category", slug: "hair-body-care" },
  { label: "About", type: "hash", hash: "about" },
  { label: "Contact", type: "hash", hash: "contact" },
];

export function SiteHeader() {
  const count = useCartStore((s) => s.getCount());
  const openCart = useCartStore((s) => s.openCart);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close shop dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("#shop-dropdown")) setShopOpen(false);
    };
    if (shopOpen) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [shopOpen]);

  const handleHashClick = useCallback(
    (hash: string) => {
      setMobileOpen(false);
      navigate({ to: "/" }).then(() => {
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
        }, 150);
      });
    },
    [navigate]
  );

  const renderMobileLink = (item: NavItem) => {
    const cls = "block py-3 text-sm font-medium border-b transition-colors hover:text-[#C9A24A] px-1";
    const style = { borderColor: "rgba(201,162,74,0.12)", color: "#C7B9AE" };

    if (item.type === "home") {
      return (
        <Link key="home" to="/" className={cls} style={style} onClick={() => setMobileOpen(false)}>
          {item.label}
        </Link>
      );
    }
    if (item.type === "category") {
      return (
        <Link
          key={item.slug}
          to="/category/$slug"
          params={{ slug: item.slug }}
          className={cls}
          style={style}
          onClick={() => setMobileOpen(false)}
        >
          {item.label}
        </Link>
      );
    }
    if (item.type === "hash") {
      return (
        <button
          key={item.hash}
          onClick={() => handleHashClick(item.hash)}
          className={`${cls} w-full text-left`}
          style={style}
        >
          {item.label}
        </button>
      );
    }
    if (item.type === "page") {
      return (
        <Link key={item.to} to={item.to} className={cls} style={style} onClick={() => setMobileOpen(false)}>
          {item.label}
        </Link>
      );
    }
    return null;
  };

  return (
    <>
      {/* Top accent bar */}
      <div
        className="w-full py-1 text-center text-[10px] tracking-[0.2em] uppercase font-medium"
        style={{ background: "linear-gradient(90deg, #1A0909, #2D0F10, #1A0909)", color: "#C9A24A" }}
      >
        ✦ &nbsp; Free Delivery Above ₹499 &nbsp; • &nbsp; Stone-Ground Daily &nbsp; • &nbsp; 100% Natural &nbsp; ✦
      </div>

      <header
        className="sticky top-0 z-50 w-full transition-all duration-500"
        style={{
          background: scrolled ? "rgba(26,9,9,0.97)" : "rgba(26,9,9,0.93)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(201,162,74,0.2)",
          boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.5), 0 1px 0 rgba(201,162,74,0.15)" : "none",
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">

          {/* ── Logo ─────────────────────────────────── */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="relative">
              <div
                className="absolute inset-0 rounded-full blur-md opacity-50 group-hover:opacity-90 transition-opacity"
                style={{ background: "radial-gradient(circle, rgba(201,162,74,0.4) 0%, transparent 70%)" }}
              />
              <img
                src={crest}
                alt="Erode Masala"
                className="relative h-9 w-9 animate-float"
                width={36}
                height={36}
              />
            </div>
            <span className="leading-tight">
              <span className="block font-display text-base font-bold tracking-tight" style={{ color: "#F3E8D6" }}>
                Erode Masala
              </span>
              <span className="block text-[8px] tracking-[0.18em] uppercase font-medium" style={{ color: "#C9A24A" }}>
                Royal Traditional Spices
              </span>
            </span>
          </Link>

          {/* ── Desktop Nav ───────────────────────────── */}
          <nav className="hidden lg:flex items-center gap-1">

            {/* Home */}
            <Link
              to="/"
              className="nav-link px-3 py-2 text-sm font-medium whitespace-nowrap"
            >
              Home
            </Link>

            {/* Shop dropdown */}
            <div id="shop-dropdown" className="relative">
              <button
                onClick={() => setShopOpen((o) => !o)}
                className="nav-link flex items-center gap-1 px-3 py-2 text-sm font-medium whitespace-nowrap"
                style={{ color: shopOpen ? "#C9A24A" : undefined }}
              >
                Shop
                <ChevronDown
                  className="h-3.5 w-3.5 transition-transform duration-200"
                  style={{ transform: shopOpen ? "rotate(180deg)" : "rotate(0deg)", color: "#C9A24A" }}
                />
              </button>

              {/* Dropdown panel */}
              {shopOpen && (
                <div
                  className="absolute left-0 top-full mt-2 w-56 rounded-xl shadow-2xl animate-fade-in py-2 z-50"
                  style={{
                    background: "#2D0F10",
                    border: "1px solid rgba(201,162,74,0.3)",
                    boxShadow: "0 16px 40px rgba(0,0,0,0.5), 0 0 20px rgba(201,162,74,0.08)",
                  }}
                >
                  {/* Gold top line */}
                  <div className="absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #C9A24A, transparent)" }} />

                  {CATEGORY_ITEMS.map((cat) => (
                    <Link
                      key={cat.slug}
                      to="/category/$slug"
                      params={{ slug: cat.slug }}
                      onClick={() => { setShopOpen(false); setMobileOpen(false); }}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm transition-all"
                      style={{ color: "#C7B9AE" }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLElement).style.color = "#C9A24A";
                        (e.currentTarget as HTMLElement).style.background = "rgba(201,162,74,0.07)";
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLElement).style.color = "#C7B9AE";
                        (e.currentTarget as HTMLElement).style.background = "transparent";
                      }}
                    >
                      <span className="text-base">{cat.emoji}</span>
                      <span className="font-medium">{cat.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* About */}
            <button
              onClick={() => handleHashClick("about")}
              className="nav-link px-3 py-2 text-sm font-medium whitespace-nowrap"
            >
              About
            </button>

            {/* Contact */}
            <button
              onClick={() => handleHashClick("contact")}
              className="nav-link px-3 py-2 text-sm font-medium whitespace-nowrap"
            >
              Contact
            </button>

            {/* Price List — gold CTA button */}
            <Link
              to="/price-list"
              className="ml-2 flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-all hover:scale-105 whitespace-nowrap"
              style={{
                background: "linear-gradient(135deg, #C9A24A, #E0C070)",
                color: "#1A0909",
                boxShadow: "0 2px 12px rgba(201,162,74,0.35)",
              }}
            >
              <Crown className="h-3.5 w-3.5" />
              Price List
            </Link>
          </nav>

          {/* ── Actions ───────────────────────────────── */}
          <div className="flex items-center gap-1.5">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full transition-all hover:bg-[rgba(201,162,74,0.12)] hover:scale-110"
              aria-label="Search"
            >
              <Search className="h-[17px] w-[17px]" style={{ color: "#C7B9AE" }} />
            </button>

            {/* Cart */}
            <button
              onClick={openCart}
              className="relative flex h-9 w-9 items-center justify-center rounded-full transition-all hover:bg-[rgba(201,162,74,0.12)] hover:scale-110"
              aria-label={`Cart — ${count} items`}
            >
              <ShoppingCart className="h-[17px] w-[17px]" style={{ color: "#C7B9AE" }} />
              {count > 0 && (
                <span
                  className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold animate-scale-in"
                  style={{ background: "linear-gradient(135deg, #C9A24A, #E0C070)", color: "#1A0909" }}
                >
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </button>

            {/* Mobile hamburger — only below lg */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="flex h-9 w-9 items-center justify-center rounded-full transition-all hover:bg-[rgba(201,162,74,0.12)] lg:hidden"
              aria-label="Menu"
            >
              {mobileOpen
                ? <X className="h-5 w-5" style={{ color: "#C9A24A" }} />
                : <Menu className="h-5 w-5" style={{ color: "#C7B9AE" }} />}
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ───────────────────────────── */}
        {mobileOpen && (
          <div
            className="border-t px-5 pb-5 pt-2 lg:hidden animate-fade-in"
            style={{
              borderColor: "rgba(201,162,74,0.15)",
              background: "rgba(26,9,9,0.98)",
            }}
          >
            {ALL_MOBILE_ITEMS.map((item) => renderMobileLink(item))}

            <div className="mt-4 pt-4" style={{ borderTop: "1px solid rgba(201,162,74,0.12)" }}>
              <Link
                to="/price-list"
                onClick={() => setMobileOpen(false)}
                className="btn-gold flex w-full items-center justify-center gap-2 py-3"
              >
                <Crown className="h-4 w-4" />
                View Price List
              </Link>
            </div>
          </div>
        )}
      </header>

      <CartDrawer />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}