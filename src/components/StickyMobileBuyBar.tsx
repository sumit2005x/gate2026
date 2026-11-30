"use client";

import { DigitalProduct } from "@/lib/types";
import { ArrowRight, Zap } from "lucide-react";

export default function StickyMobileBuyBar({ product }: { product: DigitalProduct }) {
  const scrollToCheckout = () => {
    const target =
      document.getElementById("direct-checkout-mobile") ||
      document.getElementById("direct-checkout-desktop") ||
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
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-paper/95 backdrop-blur-md border-t border-rule px-4 py-2.5">
      <div className="max-w-md mx-auto flex items-center justify-between gap-3">
        {/* Price Column */}
        <div className="flex flex-col tabular-nums">
          <div className="flex items-baseline gap-1.5">
            <span className="font-serif text-xl font-bold text-ink leading-none">
              ₹{product.price}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <s className="text-xs text-muted line-through font-sans">
                ₹{product.compareAtPrice}
              </s>
            )}
            {discountPercent && (
              <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-paper px-1 py-0.5 rounded border border-rule">
                {discountPercent}% off
              </span>
            )}
          </div>
          <span className="text-[10px] font-mono text-muted flex items-center gap-1 mt-0.5">
            <Zap className="w-2.5 h-2.5 text-accent" />
            <span>Instant download</span>
          </span>
        </div>

        {/* Action Button */}
        <button
          onClick={scrollToCheckout}
          className="btn-ink text-xs py-2 px-4 rounded-lg font-medium flex items-center gap-1 shrink-0"
        >
          <span>Buy now · ₹{product.price}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
