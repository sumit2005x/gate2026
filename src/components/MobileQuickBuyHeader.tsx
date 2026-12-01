"use client";

import { DigitalProduct } from "@/lib/types";
import { ArrowRight, Zap, ShieldCheck } from "lucide-react";

export default function MobileQuickBuyHeader({ product }: { product: DigitalProduct }) {
  const titleUpper = product.title.toUpperCase();
  const isCh = titleUpper.includes("CHEMICAL") || product.category.toLowerCase().includes("chemical");
  const isCivil = titleUpper.includes("CIVIL") || product.category.toLowerCase().includes("civil");
  const isEe = titleUpper.includes("ELECTRICAL") || titleUpper.includes("GATE EE") || product.category.toLowerCase().includes("electrical");
  const isMech = titleUpper.includes("MECH") || product.category.toLowerCase().includes("mechanical");
  const isEce = titleUpper.includes("ECE") || product.category.toLowerCase().includes("electronics");
  const targetExamLabel = isCh ? "GATE Chemical 2027" : isCivil ? "GATE Civil 2027" : isEe ? "GATE EE 2027" : isMech ? "GATE Mechanical 2027" : isEce ? "GATE ECE 2027" : "GATE CSE 2026 / 2027";

  const scrollToCheckout = () => {
    const target =
      document.getElementById("direct-checkout-mobile") ||
      document.querySelector("form");

    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      const input = target.querySelector("input[type='email']") as HTMLInputElement;
      if (input) {
        setTimeout(() => input.focus(), 300);
      }
    }
  };

  const discountPercent =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : null;

  return (
    <div className="lg:hidden space-y-2.5 pb-4 border-b border-rule">
      {/* Top Tag & Format */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
        <span className="bg-paper-2 border border-rule text-accent font-medium px-2 py-0.5 rounded">
          {targetExamLabel}
        </span>
        <span className="text-muted">·</span>
        <span className="text-muted">{product.format}</span>
      </div>

      {/* Main Title */}
      <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-ink leading-tight">
        {product.title}
      </h1>

      {/* Subtitle */}
      {product.subtitle && (
        <p className="text-xs text-ink-2 leading-relaxed">
          {product.subtitle}
        </p>
      )}

      {/* Price Block */}
      <div className="flex items-baseline gap-2 pt-0.5 tabular-nums">
        <span className="font-serif text-2xl font-bold text-ink">
          ₹{product.price}
        </span>
        {product.compareAtPrice && product.compareAtPrice > product.price && (
          <s className="text-xs font-sans text-muted line-through">
            ₹{product.compareAtPrice}
          </s>
        )}
        {discountPercent && (
          <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-paper px-1.5 py-0.5 rounded border border-rule">
            {discountPercent}% off
          </span>
        )}
      </div>

      {/* Quick Buy CTA above the image */}
      <button
        onClick={scrollToCheckout}
        className="btn-ink w-full py-2.5 rounded-lg text-center font-medium text-xs flex items-center justify-center gap-1.5"
      >
        <span>Instant Access · ₹{product.price}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>

      <div className="flex items-center justify-center gap-3 text-[11px] font-mono text-muted pt-0.5">
        <span className="flex items-center gap-1">
          <Zap className="w-3 h-3 text-accent" />
          <span>Instant Download</span>
        </span>
        <span>·</span>
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-accent" />
          <span>7-Day Guarantee</span>
        </span>
      </div>
    </div>
  );
}
