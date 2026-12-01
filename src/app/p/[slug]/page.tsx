import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DirectCheckoutCard from "@/components/DirectCheckoutCard";
import ProductDetailsClient from "./ProductDetailsClient";
import MobileQuickBuyHeader from "@/components/MobileQuickBuyHeader";
import StickyMobileBuyBar from "@/components/StickyMobileBuyBar";
import { db } from "@/lib/db";
import { isSupabaseConfigured } from "@/lib/supabase";
import { supabaseDb } from "@/lib/supabase-db";
import { Share2, ArrowLeft, ChevronDown, HelpCircle } from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export function generateStaticParams() {
  const products = db.getProducts({ includeUnpublished: true });
  return products.map((p) => ({
    slug: p.slug,
  }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let product = null;
  if (isSupabaseConfigured()) {
    product = (await supabaseDb.getProductBySlug(slug)) || db.getProductBySlug(slug) || db.getProductById(slug);
  } else {
    product = db.getProductBySlug(slug) || db.getProductById(slug);
  }

  if (!product) {
    notFound();
  }

  const titleUpper = product.title.toUpperCase();
  const isCh = titleUpper.includes("CHEMICAL") || product.category.toLowerCase().includes("chemical");
  const isCivil = titleUpper.includes("CIVIL") || product.category.toLowerCase().includes("civil");
  const isEe = titleUpper.includes("ELECTRICAL") || titleUpper.includes("GATE EE") || product.category.toLowerCase().includes("electrical");
  const isMech = titleUpper.includes("MECH") || product.category.toLowerCase().includes("mechanical");
  const isEce = titleUpper.includes("ECE") || product.category.toLowerCase().includes("electronics");
  const targetExamLabel = isCh ? "GATE Chemical 2027" : isCivil ? "GATE Civil 2027" : isEe ? "GATE EE 2027" : isMech ? "GATE Mechanical 2027" : isEce ? "GATE ECE 2027" : "GATE CSE 2026 / 2027";

  let moreFromCreator = [];
  if (isSupabaseConfigured()) {
    const creatorProds = await supabaseDb.getProducts({ creator: product.creatorHandle });
    moreFromCreator = creatorProds.filter((p) => p.id !== product.id).slice(0, 4);
  } else {
    moreFromCreator = db
      .getProducts({ creator: product.creatorHandle })
      .filter((p) => p.id !== product.id)
      .slice(0, 4);
  }

  const productFaqs = [
    {
      q: "Can I use the CBT Simulator on my laptop/Mac/Linux?",
      a: "Yes. The CBT Simulator is an offline, standalone web application. Just open the .html file inside Google Chrome, Edge, Safari, or Firefox on any PC, laptop, or tablet. No installation, login, or internet required.",
    },
    {
      q: "Are the solutions step-by-step or just answer keys?",
      a: "Every single question in both the Pattern Book and the 10 Mocks includes detailed, mathematical, step-by-step derivations, diagrammatic proofs, and formula walkthroughs—not just single-letter answer keys.",
    },
    {
      q: "How do I receive the files after payment?",
      a: "Immediately after UPI/card payment via Razorpay, you will get an instant download link on your screen, plus a permanent backup link delivered directly to your entered email address.",
    },
    {
      q: "What if the files are corrupted or I need support?",
      a: "We offer a 7-day replacement guarantee if any files are corrupt or not as described. You also have permanent access to your purchases via the 'My purchases' page.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <Navbar />

      <main className="flex-1 pb-20">
        {/* Top breadcrumb */}
        <div className="border-b border-rule bg-paper-2/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between text-xs font-mono text-muted">
            <div className="flex items-center gap-2">
              <Link href="/browse" className="hover:text-ink flex items-center gap-1 transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Browse</span>
              </Link>
              <span>/</span>
              <span>{targetExamLabel}</span>
            </div>

            <div className="flex items-center gap-1.5 text-muted">
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </div>
          </div>
        </div>

        {/* Product Hero Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Visual Gallery, Mobile Header, Mobile Checkout & Detailed Breakdown */}
            <div className="lg:col-span-7 space-y-6">
              {/* Mobile-Only Header: Title, Price & Quick Buy Button above the fold */}
              <MobileQuickBuyHeader product={product} />

              {/* Cover Gallery & Interactive Sample Viewer */}
              <ProductDetailsClient product={product} />

              {/* Mobile-Only Checkout Card Placement */}
              <div id="direct-checkout-mobile" className="lg:hidden pt-2">
                <DirectCheckoutCard product={product} />
              </div>

              {/* Description & Concrete Breakdown */}
              <div className="space-y-6 pt-6 border-t border-rule">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-ink mb-3">
                    What&apos;s Inside &amp; Overview
                  </h3>
                  <div className="prose prose-neutral max-w-none text-ink-2 text-xs sm:text-sm leading-relaxed whitespace-pre-line bg-paper-2/50 border border-rule p-4 sm:p-6 rounded-xl font-sans">
                    {product.description}
                  </div>
                </div>

                {/* Specification Table */}
                <div className="pt-6 border-t border-rule">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted font-semibold mb-3">
                    Product Details &amp; Specifications
                  </h4>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-xs sm:text-sm">
                    <div className="border-b border-rule pb-2 flex justify-between">
                      <dt className="text-muted">Format</dt>
                      <dd className="font-medium text-ink">{product.format}</dd>
                    </div>
                    <div className="border-b border-rule pb-2 flex justify-between">
                      <dt className="text-muted">Target Exam</dt>
                      <dd className="font-medium text-accent">{targetExamLabel}</dd>
                    </div>
                    <div className="border-b border-rule pb-2 flex justify-between">
                      <dt className="text-muted">Language</dt>
                      <dd className="font-medium text-ink">{product.language}</dd>
                    </div>
                    <div className="border-b border-rule pb-2 flex justify-between">
                      <dt className="text-muted">Size</dt>
                      <dd className="font-medium text-ink tabular-nums">{product.fileSize}</dd>
                    </div>
                    <div className="border-b border-rule pb-2 flex justify-between">
                      <dt className="text-muted">Delivery</dt>
                      <dd className="font-medium text-ink">{product.delivery}</dd>
                    </div>
                    <div className="border-b border-rule pb-2 flex justify-between">
                      <dt className="text-muted">Access</dt>
                      <dd className="font-medium text-ink">{product.access}</dd>
                    </div>
                    <div className="border-b border-rule pb-2 flex justify-between">
                      <dt className="text-muted">Refunds</dt>
                      <dd className="font-medium text-ink">{product.refunds}</dd>
                    </div>
                    <div className="border-b border-rule pb-2 flex justify-between">
                      <dt className="text-muted">Category</dt>
                      <dd className="font-medium text-ink">{product.category}</dd>
                    </div>
                  </dl>
                </div>

                {/* Product FAQ Accordion */}
                <div className="pt-6 border-t border-rule">
                  <div className="flex items-center gap-2 mb-3">
                    <HelpCircle className="w-4 h-4 text-accent" />
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-ink">
                      Frequently Asked Questions
                    </h4>
                  </div>
                  <div className="divide-y divide-rule border-y border-rule">
                    {productFaqs.map((faq, idx) => (
                      <details key={idx} className="group py-3.5 text-left cursor-pointer">
                        <summary className="flex items-center justify-between text-xs sm:text-sm font-medium text-ink list-none">
                          <span className="flex items-center gap-2">
                            <span className="font-mono text-xs text-muted tabular-nums">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span>{faq.q}</span>
                          </span>
                          <span className="text-muted group-open:rotate-180 transition-transform">
                            <ChevronDown className="w-3.5 h-3.5" />
                          </span>
                        </summary>
                        <p className="mt-2.5 text-xs sm:text-sm text-ink-2 pl-6 leading-relaxed">
                          {faq.a}
                        </p>
                      </details>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Right Column: Title, Subtitle & Sticky Direct Checkout Card */}
            <div id="direct-checkout-desktop" className="hidden lg:block lg:col-span-5 space-y-5 lg:sticky lg:top-20">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted">
                  <span className="bg-paper-2 border border-rule px-2 py-0.5 rounded text-accent font-medium">
                    {targetExamLabel}
                  </span>
                  <span>·</span>
                  <span>Instant access</span>
                  <span>·</span>
                  <span>{product.format}</span>
                </div>

                <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-tight">
                  {product.title}
                </h1>

                {product.subtitle && (
                  <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                    {product.subtitle}
                  </p>
                )}
              </div>

              {/* Instant Checkout Form Card */}
              <DirectCheckoutCard product={product} />
            </div>
          </div>
        </div>

        {/* More from Creator Section */}
        {moreFromCreator.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-rule">
            <div className="flex items-baseline justify-between mb-6 pb-2.5 border-b border-rule">
              <div>
                <span className="meta-tag block mb-0.5">CATALOG</span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-ink">
                  Other Preparation Kits
                </h3>
              </div>
              <Link
                href="/browse"
                className="text-xs font-mono text-ink hover:underline"
              >
                View all →
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {moreFromCreator.map((p) => (
                <Link key={p.id} href={`/p/${p.slug}`} className="group block">
                  <div className="aspect-[4/5] rounded-lg overflow-hidden border border-rule bg-paper-2 mb-2">
                    <img
                      src={p.coverUrl}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <h4 className="font-medium text-xs sm:text-sm text-ink line-clamp-1 group-hover:underline">
                    {p.title}
                  </h4>
                  <p className="font-serif font-bold text-sm text-ink mt-0.5 tabular-nums">₹{p.price}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Sticky Mobile Buy Bar */}
      <StickyMobileBuyBar product={product} />

      <Footer />
    </div>
  );
}
