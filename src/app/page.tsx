import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { db } from "@/lib/db";
import { isSupabaseConfigured } from "@/lib/supabase";
import { supabaseDb } from "@/lib/supabase-db";
import { ArrowRight, Check, Laptop, ShieldCheck, Zap } from "lucide-react";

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
        {/* COMPACT HEADER */}
        <section className="pt-10 pb-8 sm:pt-16 sm:pb-12 border-b border-rule/70">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-rule bg-paper-2 text-xs font-mono text-muted">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>GATE 2026 / 2027 · EXAM PREPARATION KITS</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ink leading-[1.12]">
              Digital Question Banks &amp; Mock Series
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-ink-2 max-w-2xl mx-auto leading-relaxed">
              Authentic high-yield pattern compendiums, 10 predicted full mocks, and offline TCS iON CBT exam simulators. Instant download &amp; lifetime offline access.
            </p>
          </div>
        </section>

        {/* PRODUCTS SHOWCASE */}
        <section className="py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8 pb-3 border-b border-rule">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-muted block">
                  AVAILABLE NOW
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink tracking-tight mt-0.5">
                  Choose Your Exam Kit
                </h2>
              </div>
              <span className="text-xs font-mono text-muted">
                {products.length} {products.length === 1 ? "Product" : "Products"}
              </span>
            </div>

            {/* Product Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {products.map((product) => {
                const titleUpper = product.title.toUpperCase();
                const isEce = titleUpper.includes("ECE") || product.category.toLowerCase().includes("electronics");
                const isCse = titleUpper.includes("CSE") || product.category.toLowerCase().includes("computer");
                const branchLabel = isEce ? "GATE ECE" : isCse ? "GATE CSE" : product.category;

                const discountPercent =
                  product.compareAtPrice && product.compareAtPrice > product.price
                    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
                    : null;

                const features = isEce
                  ? [
                      "800-Page Pattern Book: 18 Years PYQs (2008–2026) grouped by repeating pattern",
                      "10 Full-Length Predicted Mock Tests: Strict IISc/IIT question ratio (MSQ + MCQ + NAT)",
                      "10 Detailed Solution Manuals: Step-by-step mathematical proofs & shortcuts",
                      "Offline TCS iON CBT Simulator: Exact exam interface with virtual scientific calculator",
                    ]
                  : [
                      "711-Page Pattern Blueprint: 122 Core Question Patterns with 1,112 solved PYQs",
                      "10 Full-Length Predicted Mock Tests: Strictly on official GATE CSE weightage",
                      "Separate Step-by-Step Solutions: Full derivations & C-code walkthroughs",
                      "Offline TCS iON CBT Simulator: Standalone app with timer & instant analytics",
                    ];

                return (
                  <div
                    key={product.id}
                    className="group flex flex-col justify-between rounded-2xl border border-rule bg-paper p-6 sm:p-7 shadow-xs hover:border-accent/40 hover:shadow-lg transition-all duration-300"
                  >
                    <div>
                      {/* Product Cover Preview */}
                      <Link
                        href={`/p/${product.slug}`}
                        className="relative block aspect-[4/5] sm:aspect-[4/4.6] overflow-hidden rounded-xl border border-rule bg-paper-2 mb-6"
                      >
                        <img
                          src={product.coverUrl || "/covers/nat-master.svg"}
                          alt={product.title}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                          loading="lazy"
                        />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                          <span className="bg-ink/90 backdrop-blur-md text-paper font-mono text-xs font-semibold px-2.5 py-1 rounded shadow-sm">
                            {branchLabel}
                          </span>
                          {discountPercent && (
                            <span className="bg-emerald-600 text-white font-mono text-xs font-semibold px-2.5 py-1 rounded shadow-sm">
                              SAVE {discountPercent}%
                            </span>
                          )}
                        </div>

                        {/* Bottom Format Badge */}
                        <div className="absolute bottom-3 right-3 bg-paper/95 backdrop-blur-md border border-rule text-ink font-mono text-[11px] font-semibold px-2.5 py-1 rounded shadow-xs">
                          {product.fileSize || "COMPLETE BUNDLE"}
                        </div>
                      </Link>

                      {/* Stream / Metadata */}
                      <div className="flex items-center gap-2 text-xs font-mono text-muted mb-2">
                        <span className="uppercase tracking-wider font-semibold text-accent">
                          {branchLabel} MASTER PACK
                        </span>
                        <span>·</span>
                        <span>Instant Access</span>
                      </div>

                      {/* Title */}
                      <Link href={`/p/${product.slug}`}>
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-ink leading-snug group-hover:text-accent transition-colors">
                          {product.title}
                        </h3>
                      </Link>

                      {/* Subtitle */}
                      {product.subtitle && (
                        <p className="mt-2 text-xs sm:text-sm text-ink-2 line-clamp-2 leading-relaxed">
                          {product.subtitle}
                        </p>
                      )}

                      {/* Key Features Breakdown */}
                      <div className="mt-5 pt-4 border-t border-rule space-y-2.5">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-muted font-semibold">
                          What&apos;s Included:
                        </p>
                        <ul className="space-y-2 text-xs sm:text-[13px] text-ink-2">
                          {features.map((feat, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span className="leading-snug">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Pricing & CTA */}
                    <div className="mt-6 pt-5 border-t border-rule flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-serif text-3xl font-bold text-ink">
                            ₹{product.price}
                          </span>
                          {product.compareAtPrice && product.compareAtPrice > product.price && (
                            <s className="font-sans text-sm text-muted line-through">
                              ₹{product.compareAtPrice}
                            </s>
                          )}
                        </div>
                        <p className="text-[11px] font-mono text-muted mt-0.5">
                          One-time fee · Lifetime offline access
                        </p>
                      </div>

                      <Link
                        href={`/p/${product.slug}`}
                        className="btn-ink text-sm py-3 px-6 rounded-full inline-flex items-center justify-center gap-2 shadow-xs hover:scale-[1.02] active:scale-[0.98] transition-all font-medium"
                      >
                        <span>Get Instant Access</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* TRUST SIGNALS */}
            <div className="mt-14 pt-10 border-t border-rule grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-paper-2/60 border border-rule/80">
                <Zap className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-ink">Instant Delivery</h4>
                  <p className="text-xs text-ink-2 mt-0.5 leading-relaxed">
                    Immediate on-screen download + permanent backup link delivered directly to your entered email.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-paper-2/60 border border-rule/80">
                <Laptop className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-ink">100% Offline Forever</h4>
                  <p className="text-xs text-ink-2 mt-0.5 leading-relaxed">
                    Standalone PDFs and CBT Simulator run offline in Chrome/Edge on Laptop, Mac &amp; PC without internet.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-paper-2/60 border border-rule/80">
                <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-ink">Verified &amp; Secure Payment</h4>
                  <p className="text-xs text-ink-2 mt-0.5 leading-relaxed">
                    Pay securely via UPI (GPay, PhonePe, Paytm), Debit/Credit Cards, or Netbanking powered by Razorpay.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
