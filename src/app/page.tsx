import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { db } from "@/lib/db";
import { isSupabaseConfigured } from "@/lib/supabase";
import { supabaseDb } from "@/lib/supabase-db";
import { ArrowRight, BookOpen, ShieldCheck, Sparkles, Check, ChevronDown } from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
  const allProducts = isSupabaseConfigured()
    ? await supabaseDb.getProducts({ includeUnpublished: false })
    : db.getProducts({ includeUnpublished: false });
  const featured = allProducts.slice(0, 5);
  const bundles = allProducts.filter((p) => p.format.toLowerCase().includes("bundle"));

  const faqs = [
    {
      q: "Can I use the CBT Simulator on my laptop/Mac/Linux?",
      a: "Yes. The CBT Simulator is an offline, standalone web application. Just open the .html file inside Google Chrome, Edge, Safari, or Firefox on any PC, laptop, or tablet. No installation, login, or internet required.",
    },
    {
      q: "Are the solutions step-by-step or just answer keys?",
      a: "Every single question in both the 90-Day Patterns Book and the 10 Mocks includes detailed, mathematical, step-by-step derivations, diagrammatic proofs, and C-code walkthroughs—not just single-letter answer keys.",
    },
    {
      q: "How do I receive the files after payment?",
      a: "Immediately after UPI/card payment via Razorpay, you will get an instant download link on your screen, plus a permanent backup link delivered directly to your entered email address.",
    },
    {
      q: "How do I pay?",
      a: "Through Razorpay: UPI (GPay, PhonePe, Paytm), debit and credit cards, netbanking and wallets. The download unlocks the moment payment goes through. No account needed.",
    },
    {
      q: "Where do I find my purchases later?",
      a: "Signed in: in your Library. Bought without an account: open My purchases and enter your email with your order number (BD…) or the Razorpay payment ID (pay_…) from Razorpay's receipt.",
    },
    {
      q: "What if the file doesn't open?",
      a: "Write to us within 7 days of buying. If the file is broken or not as described, we fix it or refund you in full. See the Refund Policy.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="border-b border-rule pt-12 pb-16 sm:pt-20 sm:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl space-y-8">
              {/* Top provenance badge */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className="bg-accent/10 text-accent font-semibold px-3 py-1 rounded-full border border-accent/25 tracking-wide">
                  90-DAY HIGH-YIELD GATE CSE PREPARATION · INDIA
                </span>
                <span className="text-muted hidden sm:inline">·</span>
                <span className="text-muted hidden sm:inline">GATE CSE 2026 / 2027 Sprint Edition</span>
              </div>

              {/* Headline */}
              <div className="space-y-4">
                <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-ink leading-[1.08]">
                  Don't study all 178 chapters equally. <br className="hidden sm:inline" />
                  <span className="text-accent font-normal italic">Master what GATE actually repeats.</span>
                </h1>
                <p className="text-base sm:text-xl text-ink-2 max-w-2xl leading-relaxed">
                  122 high-frequency question patterns from 2008–2026, paired with 10 full-length predicted TCS iON mocks. Instant download, lifetime offline access.
                </p>
              </div>

              {/* Hero Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/p/gate-cse-2027-ultimate-mock-series-repeated-patterns-bundle"
                  className="btn-ink text-base px-7 py-3.5 rounded-full shadow-sm hover:scale-[1.02] transition-transform inline-flex items-center gap-2"
                >
                  <span>Browse High-Yield Bundle</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: NEW THIS WEEK / FEATURED TITLES */}
        <section id="new-this-week" className="py-16 sm:py-20 border-b border-rule">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-rule">
              <div>
                <span className="num-pill block mb-1">01 · RECENT RELEASES</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink tracking-tight">
                  New this week
                </h2>
              </div>
              <Link
                href="/browse?sort=new"
                className="text-sm font-medium text-ink hover:underline underline-offset-4 flex items-center gap-1"
              >
                <span>All titles</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
              {featured.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* SECTION: COMPLETE PACKS & BUNDLES */}
        {bundles.length > 0 && (
          <section className="py-16 bg-paper-2/60 border-b border-rule">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-rule">
                <div>
                  <span className="num-pill block mb-1">02 · VALUE PACKS</span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink tracking-tight">
                    Complete Bundles
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {bundles.map((bundle) => {
                  const discountPercent =
                    bundle.compareAtPrice && bundle.compareAtPrice > bundle.price
                      ? Math.round(((bundle.compareAtPrice - bundle.price) / bundle.compareAtPrice) * 100)
                      : null;

                  return (
                    <div
                      key={bundle.id}
                      className="p-6 rounded-2xl border border-rule bg-paper shadow-xs flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono text-muted">
                          <span>BUNDLE · {bundle.creatorName}</span>
                          {discountPercent ? (
                            <span className="bg-accent/10 text-accent font-semibold px-2 py-0.5 rounded">
                              Save {discountPercent}%
                            </span>
                          ) : (
                            <span className="bg-accent/10 text-accent font-semibold px-2 py-0.5 rounded">
                              Instant Access
                            </span>
                          )}
                        </div>
                        <h3 className="font-serif text-2xl font-bold text-ink">
                          {bundle.title}
                        </h3>
                        <p className="text-sm text-ink-2 line-clamp-2">
                          {bundle.subtitle}
                        </p>
                      </div>

                      <div className="pt-6 mt-6 border-t border-rule flex items-center justify-between">
                        <div>
                          <span className="font-serif text-3xl font-bold text-ink">
                            ₹{bundle.price}
                          </span>
                          {bundle.compareAtPrice && (
                            <s className="ml-2 font-sans text-sm text-muted line-through">
                              ₹{bundle.compareAtPrice}
                            </s>
                          )}
                        </div>

                        <Link
                          href={`/p/${bundle.slug}`}
                          className="btn-cobalt text-xs py-2 px-4 rounded-full"
                        >
                          <span>View Bundle</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* SECTION: FAQ ACCORDION */}
        <section id="faq" className="py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center space-y-2">
              <span className="num-pill">03 · ANSWERS</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
                Questions
              </h2>
            </div>

            <div className="divide-y divide-rule border-y border-rule">
              {faqs.map((faq, idx) => (
                <details key={idx} className="group py-5 text-left cursor-pointer">
                  <summary className="flex items-center justify-between text-base sm:text-lg font-medium text-ink list-none">
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{faq.q}</span>
                    </span>
                    <span className="text-muted group-open:rotate-180 transition-transform">
                      <ChevronDown className="w-5 h-5" />
                    </span>
                  </summary>
                  <p className="mt-4 text-sm sm:text-base text-ink-2 pl-8 leading-relaxed">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
