import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { db } from "@/lib/db";
import { isSupabaseConfigured } from "@/lib/supabase";
import { supabaseDb } from "@/lib/supabase-db";
import { ArrowRight, Laptop, ShieldCheck, Zap } from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
  const allProducts = isSupabaseConfigured()
    ? await supabaseDb.getProducts({ includeUnpublished: false })
    : db.getProducts({ includeUnpublished: false });

  // Only display actively published products
  const products = allProducts.filter((p) => p.published !== false);

  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <Navbar />

      <main className="flex-1">
        {/* COMPACT SLIM HEADER */}
        <section className="pt-5 pb-4 sm:pt-6 sm:pb-5 border-b border-rule">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-muted mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>GATE 2026 / 2027 · EXAM PREPARATION KITS</span>
              </div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                Digital Question Banks &amp; Mock Series
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-ink-2 max-w-md sm:text-right leading-relaxed">
              Pattern compendiums, predicted mocks &amp; offline TCS iON CBT simulators. Instant download.
            </p>
          </div>
        </section>

        {/* PRODUCTS CATALOG - COMPACT CARD GRID */}
        <section className="py-6 sm:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-5 pb-2.5 border-b border-rule">
              <span className="text-xs font-mono uppercase tracking-wider text-muted font-medium">
                All Publications ({products.length})
              </span>
              <span className="text-xs font-mono text-muted hidden sm:inline">
                100% Offline Access · Instant Download
              </span>
            </div>

            {/* Small Card Grid: 4 cols on desktop, 3 on tablet, 2 on mobile */}
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {products.map((product) => {
                const titleUpper = product.title.toUpperCase();
                const isCh = titleUpper.includes("CHEMICAL") || product.category.toLowerCase().includes("chemical");
                const isCivil = titleUpper.includes("CIVIL") || product.category.toLowerCase().includes("civil");
                const isEe = titleUpper.includes("ELECTRICAL") || titleUpper.includes("GATE EE") || product.category.toLowerCase().includes("electrical");
                const isMech = titleUpper.includes("MECH") || product.category.toLowerCase().includes("mechanical");
                const isEce = titleUpper.includes("ECE") || product.category.toLowerCase().includes("electronics");
                const isCse = titleUpper.includes("CSE") || product.category.toLowerCase().includes("computer");
                const branchLabel = isCh ? "GATE CH" : isCivil ? "GATE Civil" : isEe ? "GATE EE" : isMech ? "GATE ME" : isEce ? "GATE ECE" : isCse ? "GATE CSE" : product.category;

                const discountPercent =
                  product.compareAtPrice && product.compareAtPrice > product.price
                    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
                    : null;

                return (
                  <div
                    key={product.id}
                    className="group flex flex-col justify-between rounded-xl border border-rule bg-paper p-3.5 sm:p-4 hover:border-ink-2/30 transition-colors"
                  >
                    <div>
                      {/* Compact Cover */}
                      <Link
                        href={`/p/${product.slug}`}
                        className="relative block aspect-[4/5] overflow-hidden rounded-lg border border-rule bg-paper-2 mb-3"
                      >
                        <img
                          src={product.coverUrl || "/covers/nat-master.svg"}
                          alt={product.title}
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                          loading="lazy"
                        />

                        {/* Top Badges */}
                        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
                          <span className="bg-paper/90 backdrop-blur-sm border border-rule text-ink font-mono text-[10px] font-semibold px-2 py-0.5 rounded">
                            {branchLabel}
                          </span>
                          {discountPercent && (
                            <span className="bg-paper/90 backdrop-blur-sm border border-rule text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded">
                              {discountPercent}% off
                            </span>
                          )}
                        </div>

                        {/* Format Pill on bottom */}
                        <div className="absolute bottom-2 right-2 bg-paper/90 backdrop-blur-sm border border-rule text-ink font-mono text-[9px] font-medium px-1.5 py-0.5 rounded">
                          {product.format?.toLowerCase().includes("bundle") || product.format?.toLowerCase().includes("zip")
                            ? "BUNDLE"
                            : "PDF"}
                        </div>
                      </Link>

                      {/* Stream & Size info */}
                      <div className="flex items-center justify-between text-[11px] font-mono text-muted mb-1">
                        <span className="text-accent font-medium">{branchLabel}</span>
                        <span>{product.fileSize || "Instant ZIP"}</span>
                      </div>

                      {/* Title */}
                      <Link href={`/p/${product.slug}`}>
                        <h2 className="font-serif text-sm sm:text-[15px] font-semibold text-ink leading-snug line-clamp-2 hover:underline underline-offset-2">
                          {product.title}
                        </h2>
                      </Link>

                      {/* Subtitle */}
                      {product.subtitle && (
                        <p className="mt-1 text-[11px] sm:text-xs text-ink-2 line-clamp-2 leading-relaxed">
                          {product.subtitle}
                        </p>
                      )}
                    </div>

                    {/* Price & Action */}
                    <div className="mt-3.5 pt-3 border-t border-rule flex items-center justify-between gap-2">
                      <div className="tabular-nums">
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-serif text-lg sm:text-xl font-bold text-ink">
                            ₹{product.price}
                          </span>
                          {product.compareAtPrice && product.compareAtPrice > product.price && (
                            <s className="font-sans text-xs text-muted line-through">
                              ₹{product.compareAtPrice}
                            </s>
                          )}
                        </div>
                      </div>

                      <Link
                        href={`/p/${product.slug}`}
                        className="btn-ink text-xs py-1.5 px-3 rounded-lg inline-flex items-center gap-1 font-medium shrink-0"
                      >
                        <span>View</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* MINIMAL TRUST BAR */}
            <div className="mt-8 pt-6 border-t border-rule grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-muted">
              <div className="flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-accent shrink-0" />
                <span>Instant download upon payment + email backup</span>
              </div>
              <div className="flex items-center gap-2">
                <Laptop className="w-3.5 h-3.5 text-accent shrink-0" />
                <span>100% offline access · Laptop, Mac &amp; Mobile</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-accent shrink-0" />
                <span>Secure UPI, Cards &amp; Netbanking via Razorpay</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
