import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import crest from "@/assets/erode-crest.png";
import { PRODUCTS, CATEGORIES } from "@/lib/products";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import type { LocalProduct, ProductCategory } from "@/lib/products";

const TITLE = "Product Price List | Erode Masala";
const DESCRIPTION =
  "Complete price list of all 26 Erode Masala products — spices, flours, pickles, masalas, rice podis, health mixes and herbal care from Erode, Tamil Nadu.";

export const Route = createFileRoute("/price-list")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: PriceListPage,
});

function PriceListPage() {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const handleAddToCart = (product: LocalProduct) => {
    addItem(product, 1);
    toast.success(`${product.name} added to cart!`, { position: "top-center" });
    openCart();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section
        className="relative overflow-hidden py-16 text-white"
        style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 60%, #ff6600 100%)" }}
      >
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.5) 0%, transparent 60%)" }} />
        <div className="relative mx-auto max-w-7xl px-5">
          <Link to="/" className="mb-8 inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <div className="flex flex-col items-center text-center">
            <img src={crest} alt="Erode Masala" className="h-20 w-20 mb-5" />
            <span className="text-[11px] tracking-royal text-white/60 mb-3">Erode • Tamil Nadu • Since 1978</span>
            <h1 className="font-display text-5xl font-bold text-white md:text-6xl">
              Erode Masala
            </h1>
            <p
              className="font-display text-2xl mt-1"
              style={{ background: "linear-gradient(90deg, #ff9900, #ffcc44)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
            >
              Product Price List
            </p>
            <div className="mt-4 h-0.5 w-24 rounded-full" style={{ background: "linear-gradient(90deg, #ff6600, #ffaa00)" }} />
            <p className="mt-4 text-sm text-white/60">
              Stone-ground · No preservatives · No artificial colour · 26 Products
            </p>
          </div>
        </div>
      </section>

      {/* Category quick links */}
      <div className="border-b border-white/10 bg-background sticky top-[61px] z-30">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex gap-2 overflow-x-auto py-3">
            {CATEGORIES.map((cat) => (
              <a
                key={cat.slug}
                href={`#${cat.slug}`}
                className="flex-shrink-0 rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-white/70 transition-colors hover:border-primary hover:text-primary"
              >
                {cat.emoji} {cat.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Price List */}
      <div className="mx-auto max-w-5xl px-5 py-12 space-y-14">
        {CATEGORIES.map((cat) => {
          const products = PRODUCTS.filter((p) => p.category === (cat.slug as ProductCategory));
          return (
            <section key={cat.slug} id={cat.slug}>
              {/* Category header */}
              <div className="mb-6 flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-xl shadow-sm"
                  style={{ background: cat.gradient }}
                >
                  {cat.emoji}
                </div>
                <div className="flex-1">
                  <h2 className="font-display text-2xl font-bold text-foreground">{cat.label}</h2>
                  <p className="text-xs text-muted-foreground">{cat.count} products</p>
                </div>
                <Link
                  to="/category/$slug"
                  params={{ slug: cat.slug }}
                  className="flex items-center gap-1 text-xs font-semibold text-primary hover:gap-2 transition-all"
                >
                  Shop <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              {/* Products table */}
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-card shadow-sm">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10 bg-secondary/60">
                      <th className="px-5 py-3 text-left text-[11px] tracking-royal text-muted-foreground font-normal">Product</th>
                      <th className="px-4 py-3 text-center text-[11px] tracking-royal text-muted-foreground font-normal hidden sm:table-cell">Weight</th>
                      <th className="px-5 py-3 text-right text-[11px] tracking-royal text-muted-foreground font-normal">Price</th>
                      <th className="px-4 py-3 text-right text-[11px] tracking-royal text-muted-foreground font-normal hidden md:table-cell">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product, idx) => (
                      <tr
                        key={product.id}
                        className={`border-b border-white/10 last:border-0 transition-colors hover:bg-secondary/60 ${idx % 2 === 1 ? "bg-secondary/20" : ""}`}
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div
                              className="h-9 w-9 flex-shrink-0 rounded-lg flex items-center justify-center text-base"
                              style={product.imageSrc ? {} : { background: product.gradient }}
                            >
                              {product.imageSrc
                                ? <img src={product.imageSrc} alt={product.name} className="h-full w-full object-cover rounded-lg" />
                                : <span>{product.emoji}</span>
                              }
                            </div>
                            <div>
                              <Link
                                to="/product/$handle"
                                params={{ handle: product.handle }}
                                className="font-semibold text-foreground hover:text-primary transition-colors text-sm"
                              >
                                {product.name}
                              </Link>
                              <p className="text-xs text-muted-foreground sm:hidden">{product.weight}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-center text-muted-foreground hidden sm:table-cell">
                          {product.weight}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <span className="font-display text-lg font-bold text-primary">₹{product.price}</span>
                        </td>
                        <td className="px-4 py-3.5 text-right hidden md:table-cell">
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="rounded-full border border-primary px-3 py-1 text-xs font-semibold text-primary transition-all hover:bg-primary hover:text-white"
                          >
                            + Add
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}

        {/* Footer note */}
        <div className="rounded-2xl border border-primary/20 bg-primary/5 px-6 py-6 text-center">
          <p className="text-sm text-foreground/80 leading-relaxed">
            All products are stone-ground in small batches from sun-dried Erode chillies and single-estate turmeric.
            <br />
            <strong className="text-foreground">No preservatives. No artificial colour. No fillers.</strong>
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            📍 Erode, Tamil Nadu &nbsp;•&nbsp;
            <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="text-[#25D366] font-semibold">WhatsApp for bulk orders</a>
            &nbsp;•&nbsp; 🚚 Pan-India delivery
          </p>
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noreferrer"
            className="btn-orange mt-5 inline-flex items-center gap-2 text-sm"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Order on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
