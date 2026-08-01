import { Link } from "@tanstack/react-router";
import crest from "@/assets/erode-crest.png";

type CategorySlug = "spices-masalas" | "pickles" | "flours" | "podi-varieties" | "health-mix" | "hair-body-care";

const CATEGORIES: { label: string; slug: CategorySlug }[] = [
  { label: "Spices & Masalas", slug: "spices-masalas" },
  { label: "Pickles", slug: "pickles" },
  { label: "Flours", slug: "flours" },
  { label: "Podi Varieties", slug: "podi-varieties" },
  { label: "Health Mix", slug: "health-mix" },
  { label: "Hair & Body Care", slug: "hair-body-care" },
];

export function SiteFooter() {
  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #1A0909 0%, #150606 60%, #0E0404 100%)",
        borderTop: "1px solid rgba(201,162,74,0.2)",
      }}
    >
      {/* Ornamental top border */}
      <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, #C9A24A, #E8C87A, #C9A24A, transparent)" }} />

      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative">
                <div className="absolute inset-0 rounded-full blur-md"
                  style={{ background: "radial-gradient(circle, rgba(201,162,74,0.35) 0%, transparent 70%)" }} />
                <img src={crest} alt="Erode Masala" className="relative h-13 w-13 animate-float" style={{ height: "52px", width: "52px" }} />
              </div>
              <div>
                <p className="font-display text-xl font-bold" style={{ color: "#F3E8D6" }}>Erode Masala</p>
                <p className="text-[9px] tracking-[0.2em] uppercase font-medium mt-0.5" style={{ color: "#C9A24A" }}>Since 1978</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "#C7B9AE" }}>
              Stone-ground masalas from Erode, Tamil Nadu. Four generations of heirloom
              recipes — packed fresh, delivered across India.
            </p>

            {/* Social */}
            <div className="mt-6 flex gap-3">
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full transition-all hover:scale-110"
                style={{
                  background: "rgba(201,162,74,0.1)",
                  border: "1px solid rgba(201,162,74,0.25)",
                  color: "#C7B9AE",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = "#25D366";
                  (e.currentTarget as HTMLElement).style.borderColor = "#25D366";
                  (e.currentTarget as HTMLElement).style.color = "white";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(201,162,74,0.1)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,162,74,0.25)";
                  (e.currentTarget as HTMLElement).style.color = "#C7B9AE";
                }}
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full transition-all hover:scale-110"
                style={{
                  background: "rgba(201,162,74,0.1)",
                  border: "1px solid rgba(201,162,74,0.25)",
                  color: "#C7B9AE",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = "#E1306C";
                  (e.currentTarget as HTMLElement).style.borderColor = "#E1306C";
                  (e.currentTarget as HTMLElement).style.color = "white";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(201,162,74,0.1)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,162,74,0.25)";
                  (e.currentTarget as HTMLElement).style.color = "#C7B9AE";
                }}
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full transition-all hover:scale-110"
                style={{
                  background: "rgba(201,162,74,0.1)",
                  border: "1px solid rgba(201,162,74,0.25)",
                  color: "#C7B9AE",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = "#1877F2";
                  (e.currentTarget as HTMLElement).style.borderColor = "#1877F2";
                  (e.currentTarget as HTMLElement).style.color = "white";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(201,162,74,0.1)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,162,74,0.25)";
                  (e.currentTarget as HTMLElement).style.color = "#C7B9AE";
                }}
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-6 section-label" style={{ color: "#C9A24A" }}>Quick Links</h4>
            <ul className="space-y-3.5">
              {[
                { label: "Home", to: "/" as "/" },
                { label: "Price List", to: "/price-list" as "/price-list" },
                { label: "About Us", anchor: "about" },
                { label: "Contact", anchor: "contact" },
              ].map((l) => (
                <li key={l.label}>
                  {l.anchor ? (
                    <a
                      href={`/#${l.anchor}`}
                      className="text-sm transition-colors hover:text-[#C9A24A] flex items-center gap-2 group"
                      style={{ color: "#C7B9AE" }}
                    >
                      <span className="h-px w-4 transition-all group-hover:w-6"
                        style={{ background: "linear-gradient(90deg, #C9A24A, transparent)" }} />
                      {l.label}
                    </a>
                  ) : (
                    <Link
                      to={l.to!}
                      className="text-sm transition-colors hover:text-[#C9A24A] flex items-center gap-2 group"
                      style={{ color: "#C7B9AE" }}
                    >
                      <span className="h-px w-4 transition-all group-hover:w-6"
                        style={{ background: "linear-gradient(90deg, #C9A24A, transparent)" }} />
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="mb-6 section-label" style={{ color: "#C9A24A" }}>Shop</h4>
            <ul className="space-y-3.5">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    to="/category/$slug"
                    params={{ slug: c.slug }}
                    className="text-sm transition-colors hover:text-[#C9A24A] flex items-center gap-2 group"
                    style={{ color: "#C7B9AE" }}
                  >
                    <span className="h-px w-4 transition-all group-hover:w-6"
                      style={{ background: "linear-gradient(90deg, #C9A24A, transparent)" }} />
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-6 section-label" style={{ color: "#C9A24A" }}>Contact</h4>
            <ul className="space-y-3.5 text-sm" style={{ color: "#C7B9AE" }}>
              <li className="flex gap-3 items-start">
                <span className="shrink-0 text-base">📍</span>
                <span>Erode, Tamil Nadu — 638001</span>
              </li>
              <li className="flex gap-3 items-center">
                <span className="shrink-0 text-base">📞</span>
                <a href="tel:+919999999999" className="hover:text-[#C9A24A] transition-colors">+91 99999 99999</a>
              </li>
              <li className="flex gap-3 items-center">
                <span className="shrink-0 text-base">✉️</span>
                <a href="mailto:hello@erodemasala.com" className="hover:text-[#C9A24A] transition-colors">hello@erodemasala.com</a>
              </li>
              <li className="flex gap-3 items-center">
                <span className="shrink-0 text-base">⏰</span>
                <span>Mon–Sat, 9 am – 6 pm</span>
              </li>
            </ul>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white transition-all hover:opacity-90 hover:scale-105"
              style={{ background: "#25D366", boxShadow: "0 4px 16px rgba(37,211,102,0.3)" }}
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Order on WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{ borderTop: "1px solid rgba(201,162,74,0.15)", color: "rgba(199,185,174,0.45)" }}>
          <p>© {new Date().getFullYear()} Erode Masala. All rights reserved. &nbsp;•&nbsp; Made with ❤️ in Erode, Tamil Nadu</p>
          <Link to="/admin" className="transition-opacity opacity-30 hover:opacity-60">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}