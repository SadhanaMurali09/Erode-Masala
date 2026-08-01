import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Flame, Shield, Leaf, Package, Crown, Star, Gem } from "lucide-react";
import heroImage from "@/assets/hero-royal-spices.jpg";
import crest from "@/assets/erode-crest.png";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, getFeaturedProducts } from "@/lib/products";
import { useProductAdminStore } from "@/stores/productAdminStore";
import type { LocalProduct } from "@/lib/products";

const TITLE = "Erode Masala | Premium Traditional South Indian Spices";
const DESCRIPTION =
  "Stone-ground masalas from Erode, Tamil Nadu. Sambar, rasam, biryani masalas, podis, pickles and herbal care — authentic heirloom recipes delivered across India.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: HomePage,
});

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) { el.classList.add("visible"); return; }
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); obs.disconnect(); } },
      { threshold: 0, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function RevealDiv({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

const TESTIMONIALS = [
  { name: "Priya R.", city: "Chennai", text: "The sambar powder is absolutely authentic — reminds me of my grandmother's kitchen!", rating: 5 },
  { name: "Karthik M.", city: "Bangalore", text: "Biryani masala is world class. My family can't stop asking me to order more!", rating: 5 },
  { name: "Deepa S.", city: "Coimbatore", text: "Hair oil has reduced my hair fall in just one month. Highly recommend!", rating: 5 },
  { name: "Anbu T.", city: "Madurai", text: "Garlic pickle is addictive! Best I've had outside Tamil Nadu.", rating: 5 },
];

const TRUST_BADGES = [
  { icon: Flame, title: "Stone-Ground Daily", desc: "Cold-ground to protect volatile oils and aroma." },
  { icon: Leaf, title: "Zero Additives", desc: "No colour, no filler, no preservatives. Ever." },
  { icon: Shield, title: "Heirloom Recipes", desc: "Four-generation Kongunadu formulas." },
  { icon: Package, title: "Pan-India Delivery", desc: "Packed fresh, shipped to every pin code." },
];

function QuickViewModal({ product, onClose }: { product: LocalProduct; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div className="fixed inset-0 z-[150] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        className="absolute inset-0 backdrop-blur-sm"
        style={{ background: "rgba(10,3,3,0.8)" }}
        onClick={onClose}
      />
      {/* Bottom sheet on mobile, centered modal on desktop */}
      <div
        className="relative w-full sm:max-w-lg animate-scale-in sm:rounded-2xl rounded-t-3xl p-5 sm:p-6 shadow-2xl"
        style={{
          background: "linear-gradient(135deg, #2D0F10 0%, #1A0909 100%)",
          border: "1px solid rgba(201,162,74,0.35)",
          boxShadow: "0 24px 60px rgba(0,0,0,0.6), 0 0 40px rgba(201,162,74,0.1)",
        }}
      >
        {/* Drag handle (mobile bottom sheet) */}
        <div className="mx-auto mb-4 h-1 w-10 rounded-full sm:hidden" style={{ background: "rgba(201,162,74,0.4)" }} />
        {/* Gold ornament top */}
        <div className="absolute inset-x-0 top-0 h-px hidden sm:block" style={{ background: "linear-gradient(90deg, transparent, #C9A24A, transparent)" }} />

        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full"
          style={{ background: "rgba(201,162,74,0.1)", border: "1px solid rgba(201,162,74,0.25)" }}
        >
          <span style={{ color: "#C9A24A" }}>✕</span>
        </button>

        <div className="flex gap-4">
          <div
            className="h-24 w-24 sm:h-32 sm:w-32 flex-shrink-0 rounded-xl sm:rounded-2xl overflow-hidden flex items-center justify-center text-4xl sm:text-5xl"
            style={{ background: product.gradient }}
          >
            <span>{product.emoji}</span>
          </div>
          <div className="flex-1 min-w-0">
            <span className="section-label">{product.categoryLabel}</span>
            <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold" style={{ color: "#F3E8D6" }}>{product.name}</h3>
            <p className="mt-1 text-xs sm:text-sm" style={{ color: "#C7B9AE" }}>{product.weight}</p>
            <p
              className="font-display text-xl sm:text-2xl font-bold mt-2"
              style={{ background: "linear-gradient(135deg, #C9A24A, #E8C87A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
            >
              ₹{product.price}
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed line-clamp-3" style={{ color: "#C7B9AE" }}>{product.description}</p>
        <Link
          to="/product/$handle"
          params={{ handle: product.handle }}
          onClick={onClose}
          className="btn-gold mt-4 flex w-full items-center justify-center gap-2"
        >
          View Full Details <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

function HomePage() {
  const hiddenIds = useProductAdminStore((s) => s.hiddenIds);
  const featured = getFeaturedProducts(hiddenIds);
  const [quickViewProduct, setQuickViewProduct] = useState<LocalProduct | null>(null);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden min-h-[88vh] sm:min-h-[92vh] flex items-center">
        <img
          src={heroImage}
          alt="Premium South Indian spices"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(120deg, rgba(26,9,9,0.97) 0%, rgba(45,15,16,0.92) 55%, rgba(201,162,74,0.12) 100%)" }}
        />
        <div
          className="absolute right-0 top-0 w-1/2 h-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 80% 30%, rgba(201,162,74,0.1) 0%, transparent 70%)" }}
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 py-16 sm:py-24 md:py-32">
          <div className="max-w-xl sm:max-w-2xl">
            {/* Badge row */}
            <div className="animate-fade-in flex flex-wrap items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-full blur-lg"
                  style={{ background: "radial-gradient(circle, rgba(201,162,74,0.5) 0%, transparent 70%)" }}
                />
                <img src={crest} alt="Erode Masala" className="relative h-10 w-10 sm:h-14 sm:w-14 animate-float" />
              </div>
              <span
                className="text-[9px] sm:text-[10px] tracking-[0.22em] uppercase font-medium"
                style={{ color: "#C9A24A" }}
              >
                Erode • Tamil Nadu • Since 1978
              </span>
            </div>

            {/* Headline */}
            <h1
              className="animate-fade-in delay-100 font-display font-bold leading-tight"
              style={{ color: "#F3E8D6", fontSize: "clamp(2.25rem, 7vw, 4.5rem)" }}
            >
              The Spice of{" "}
              <span
                className="block mt-1"
                style={{
                  background: "linear-gradient(135deg, #C9A24A 0%, #E8C87A 50%, #C9A24A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Royal Kitchens
              </span>
            </h1>

            <p className="animate-fade-in delay-200 mt-4 sm:mt-6 text-sm sm:text-base leading-relaxed max-w-md" style={{ color: "rgba(199,185,174,0.85)" }}>
              Heirloom masala recipes, stone-ground daily in small batches from sun-dried Erode chillies and single-estate turmeric.
            </p>

            {/* CTA buttons — stacked on small mobile, row on larger */}
            <div className="animate-fade-in delay-300 mt-7 sm:mt-10 flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4">
              <a
                href="#collection"
                className="btn-gold flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 text-sm w-full xs:w-auto"
              >
                <Crown className="h-4 w-4" />
                Shop Now <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/price-list"
                className="flex items-center justify-center gap-2 rounded-full px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-semibold transition-all w-full xs:w-auto"
                style={{
                  border: "1px solid rgba(201,162,74,0.4)",
                  color: "#C9A24A",
                  background: "rgba(201,162,74,0.06)",
                }}
              >
                View Price List
              </Link>
            </div>

            {/* Stats — 2×2 grid on mobile, row on larger */}
            <div className="animate-fade-in delay-400 mt-10 sm:mt-14 grid grid-cols-2 sm:flex sm:flex-wrap gap-5 sm:gap-10">
              {[["26+", "Products"], ["4", "Generations"], ["Pan-India", "Delivery"], ["100%", "Natural"]].map(([val, label]) => (
                <div key={label}>
                  <p
                    className="font-display text-xl sm:text-2xl font-bold"
                    style={{ background: "linear-gradient(135deg, #C9A24A, #E8C87A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
                  >
                    {val}
                  </p>
                  <p className="text-[9px] sm:text-[10px] tracking-[0.18em] uppercase font-medium mt-0.5" style={{ color: "rgba(199,185,174,0.6)" }}>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust badges ──────────────────────────────────── */}
      <section style={{ borderTop: "1px solid rgba(201,162,74,0.15)", borderBottom: "1px solid rgba(201,162,74,0.15)", background: "linear-gradient(135deg, #2D0F10 0%, #1A0909 100%)" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-2 gap-5 sm:gap-8 lg:grid-cols-4">
            {TRUST_BADGES.map(({ icon: Icon, title, desc }, i) => (
              <RevealDiv key={title} delay={i * 80} className="flex gap-3 items-start">
                <div
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full"
                  style={{ background: "rgba(201,162,74,0.12)", border: "1px solid rgba(201,162,74,0.25)" }}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" style={{ color: "#C9A24A" }} />
                </div>
                <div>
                  <h3 className="font-semibold text-xs sm:text-sm" style={{ color: "#F3E8D6", fontFamily: "Poppins, sans-serif" }}>{title}</h3>
                  <p className="mt-0.5 text-[11px] sm:text-xs leading-relaxed" style={{ color: "#C7B9AE" }}>{desc}</p>
                </div>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ────────────────────────────────────── */}
      <section id="categories" className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-24">
        <RevealDiv className="text-center mb-10 sm:mb-14">
          <span className="section-label">Our Range</span>
          <h2 className="mt-3 font-display font-bold" style={{ color: "#F3E8D6", fontSize: "clamp(1.75rem, 5vw, 3rem)" }}>
            Shop by Category
          </h2>
          <div className="mt-4 flex justify-center">
            <div className="gold-line" />
          </div>
          <p className="mt-3 text-xs sm:text-sm" style={{ color: "#C7B9AE" }}>Six carefully curated collections for every kitchen need</p>
        </RevealDiv>

        {/* 2 columns on mobile, 3 on desktop */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {CATEGORIES.map((cat, i) => (
            <RevealDiv key={cat.slug} delay={i * 70}>
              <Link to="/category/$slug" params={{ slug: cat.slug }} className="category-card block overflow-hidden rounded-xl sm:rounded-2xl shadow-sm group">
                <div
                  className="relative flex h-32 sm:h-44 items-end p-4 sm:p-6 text-white"
                  style={{ background: cat.gradient }}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "linear-gradient(135deg, rgba(201,162,74,0.15) 0%, transparent 60%)" }}
                  />
                  <div className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: "radial-gradient(circle at 70% 30%, rgba(255,255,255,0.4) 0%, transparent 60%)" }}
                  />
                  <span className="absolute right-3 top-3 sm:right-5 sm:top-5 text-2xl sm:text-4xl drop-shadow-lg">{cat.emoji}</span>
                  <div className="relative z-10">
                    <h3 className="font-display text-sm sm:text-xl font-bold leading-tight">{cat.label}</h3>
                    <p className="text-[10px] sm:text-xs text-white/80 mt-0.5">{cat.count} products</p>
                  </div>
                  <ArrowRight className="relative ml-auto h-4 w-4 sm:h-5 sm:w-5 text-white/70 transition-all group-hover:translate-x-1 group-hover:text-[#C9A24A]" />
                </div>
                <div
                  className="px-3 sm:px-6 py-2 sm:py-3.5"
                  style={{ background: "#2D0F10", borderTop: "1px solid rgba(201,162,74,0.15)" }}
                >
                  <p className="text-[10px] sm:text-xs line-clamp-1" style={{ color: "#C7B9AE" }}>{cat.description}</p>
                </div>
              </Link>
            </RevealDiv>
          ))}
        </div>
      </section>

      {/* ── Featured Products ─────────────────────────────── */}
      <section
        id="collection"
        className="py-14 sm:py-24"
        style={{ background: "linear-gradient(135deg, #2D0F10 0%, #1A0909 100%)", borderTop: "1px solid rgba(201,162,74,0.12)", borderBottom: "1px solid rgba(201,162,74,0.12)" }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <RevealDiv className="mb-8 sm:mb-14 flex items-end justify-between">
            <div>
              <span className="section-label">Bestsellers</span>
              <h2
                className="mt-3 font-display font-bold"
                style={{ color: "#F3E8D6", fontSize: "clamp(1.75rem, 5vw, 3rem)" }}
              >
                Featured Products
              </h2>
              <div className="mt-3 gold-line" />
            </div>
            <Link
              to="/category/$slug"
              params={{ slug: "spices-masalas" }}
              className="hidden items-center gap-1.5 text-sm font-semibold transition-all hover:gap-2.5 sm:flex"
              style={{ color: "#C9A24A" }}
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </RevealDiv>

          {/* 2 columns on mobile, 3-4 on desktop */}
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {featured.map((product, i) => (
              <RevealDiv key={product.id} delay={i * 60}>
                <ProductCard product={product} onQuickView={setQuickViewProduct} />
              </RevealDiv>
            ))}
          </div>

          <div className="mt-8 sm:mt-12 text-center">
            <Link to="/category/$slug" params={{ slug: "spices-masalas" }} className="btn-gold inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 text-sm">
              Browse All Products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Heritage ─────────────────────────────────────── */}
      <section id="about" className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-24">
        <div className="grid gap-10 sm:gap-14 md:grid-cols-2 md:items-center">
          <RevealDiv>
            <span className="section-label">Our Heritage</span>
            <h2
              className="mt-3 font-display font-bold leading-tight"
              style={{ color: "#F3E8D6", fontSize: "clamp(1.75rem, 5vw, 3rem)" }}
            >
              Four Generations on the Same Grinding Stone
            </h2>
            <div className="my-5 sm:my-6 gold-line" />
            <p className="text-sm leading-relaxed" style={{ color: "#C7B9AE" }}>
              Erode's turmeric markets have perfumed our family's courtyard since 1978. Every blend begins the same way — chillies sun-dried on terracotta, spices roasted in iron kadai, then cold stone-ground so the oils never scorch.
            </p>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: "#C7B9AE" }}>
              What was once packed for households of Kongunadu is now sealed in airtight pouches and delivered to kitchens across India. The recipe never changed. Only the reach has grown.
            </p>
            <a href="/#contact" className="btn-gold mt-8 sm:mt-10 inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 text-sm">
              Get in Touch <ArrowRight className="h-4 w-4" />
            </a>
          </RevealDiv>

          <RevealDiv delay={200}>
            <div
              className="overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl relative image-gold-overlay"
              style={{ border: "1px solid rgba(201,162,74,0.25)", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}
            >
              <img
                src={heroImage}
                alt="Traditional spice grinding"
                className="w-full h-56 sm:h-80 object-cover"
              />
              <div className="absolute top-3 left-3 w-5 h-5 sm:w-6 sm:h-6 border-t-2 border-l-2" style={{ borderColor: "#C9A24A" }} />
              <div className="absolute top-3 right-3 w-5 h-5 sm:w-6 sm:h-6 border-t-2 border-r-2" style={{ borderColor: "#C9A24A" }} />
              <div className="absolute bottom-3 left-3 w-5 h-5 sm:w-6 sm:h-6 border-b-2 border-l-2" style={{ borderColor: "#C9A24A" }} />
              <div className="absolute bottom-3 right-3 w-5 h-5 sm:w-6 sm:h-6 border-b-2 border-r-2" style={{ borderColor: "#C9A24A" }} />
            </div>
          </RevealDiv>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────── */}
      <section
        className="py-14 sm:py-24"
        style={{ background: "linear-gradient(135deg, #2D0F10 0%, #1A0909 100%)", borderTop: "1px solid rgba(201,162,74,0.12)" }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <RevealDiv className="text-center mb-10 sm:mb-14">
            <span className="section-label">Customer Love</span>
            <h2
              className="mt-3 font-display font-bold"
              style={{ color: "#F3E8D6", fontSize: "clamp(1.75rem, 5vw, 3rem)" }}
            >
              What Our Customers Say
            </h2>
            <div className="mt-4 flex justify-center">
              <div className="gold-line" />
            </div>
          </RevealDiv>

          {/* 1 column mobile, 2 tablet, 4 desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {TESTIMONIALS.map((t, i) => (
              <RevealDiv key={t.name} delay={i * 80}>
                <div className="royal-card h-full p-5 sm:p-6 flex flex-col">
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-[#C9A24A] text-[#C9A24A]" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed flex-1" style={{ color: "#C7B9AE" }}>"{t.text}"</p>
                  <div className="mt-4 flex items-center gap-3 pt-4" style={{ borderTop: "1px solid rgba(201,162,74,0.12)" }}>
                    <div
                      className="h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                      style={{ background: "rgba(201,162,74,0.15)", border: "1px solid rgba(201,162,74,0.3)", color: "#C9A24A" }}
                    >
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: "#F3E8D6", fontFamily: "Poppins, sans-serif" }}>{t.name}</p>
                      <p className="text-xs" style={{ color: "#C7B9AE" }}>{t.city}</p>
                    </div>
                  </div>
                </div>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact CTA ───────────────────────────────────── */}
      <section
        id="contact"
        className="py-14 sm:py-24 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1A0909 0%, #2D0F10 50%, #1A0909 100%)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(201,162,74,0.1) 0%, transparent 70%)" }}
        />
        <div className="absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #C9A24A, #E8C87A, #C9A24A, transparent)" }} />
        <div className="absolute inset-x-0 bottom-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #C9A24A, #E8C87A, #C9A24A, transparent)" }} />

        <div className="relative mx-auto max-w-2xl px-4 sm:px-6 text-center">
          <RevealDiv>
            <div className="relative inline-block mb-6 sm:mb-8">
              <div
                className="absolute inset-0 rounded-full blur-2xl"
                style={{ background: "radial-gradient(circle, rgba(201,162,74,0.4) 0%, transparent 70%)" }}
              />
              <img src={crest} alt="Erode Masala" className="relative mx-auto animate-float" style={{ height: "60px", width: "60px" }} />
            </div>

            <div className="flex items-center justify-center gap-4 mb-5">
              <div className="h-px flex-1 max-w-[80px] sm:max-w-[120px]" style={{ background: "linear-gradient(90deg, transparent, rgba(201,162,74,0.5))" }} />
              <Gem className="h-4 w-4 sm:h-5 sm:w-5" style={{ color: "#C9A24A" }} />
              <div className="h-px flex-1 max-w-[80px] sm:max-w-[120px]" style={{ background: "linear-gradient(90deg, rgba(201,162,74,0.5), transparent)" }} />
            </div>

            <h2
              className="font-display font-bold"
              style={{ color: "#F3E8D6", fontSize: "clamp(1.75rem, 6vw, 3rem)" }}
            >
              Order Fresh Today
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed" style={{ color: "#C7B9AE" }}>
              Stone-ground to order. Packed fresh. Delivered anywhere in India.<br className="hidden sm:block" />
              WhatsApp us — we respond within 2 hours.
            </p>

            {/* Full width buttons on mobile */}
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2.5 rounded-full px-6 sm:px-7 py-3.5 text-sm font-bold text-white transition-all"
                style={{ background: "#25D366", boxShadow: "0 6px 20px rgba(37,211,102,0.35)" }}
              >
                <svg className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp Us
              </a>
              <a
                href="mailto:hello@erodemasala.com"
                className="flex items-center justify-center gap-2.5 rounded-full px-6 sm:px-7 py-3.5 text-sm font-semibold"
                style={{
                  border: "1px solid rgba(201,162,74,0.4)",
                  color: "#C9A24A",
                  background: "rgba(201,162,74,0.06)",
                }}
              >
                Send Email
              </a>
            </div>
          </RevealDiv>
        </div>
      </section>

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  );
}
