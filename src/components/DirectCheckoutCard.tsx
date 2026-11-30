"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Download, Tag, ArrowRight, Check, AlertCircle, Loader2 } from "lucide-react";
import { DigitalProduct, Order } from "@/lib/types";
import RazorpayModal from "./RazorpayModal";

interface DirectCheckoutCardProps {
  product: DigitalProduct;
}

export default function DirectCheckoutCard({ product }: DirectCheckoutCardProps) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [showCouponInput, setShowCouponInput] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
    message: string;
  } | null>(null);
  const [couponError, setCouponError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [downloadUrl, setDownloadUrl] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const discountPercent =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : null;

  const currentPayable = appliedCoupon
    ? Math.max(0, product.price - appliedCoupon.discount)
    : product.price;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    setCouponLoading(true);
    setCouponError("");

    try {
      const res = await fetch("/api/coupon/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponCode, amount: product.price }),
      });
      const data = await res.json();

      if (data.success) {
        setAppliedCoupon({
          code: couponCode.toUpperCase(),
          discount: data.discount,
          message: data.message,
        });
        setCouponError("");
      } else {
        setCouponError(data.message || "Invalid coupon");
        setAppliedCoupon(null);
      }
    } catch {
      setCouponError("Could not validate coupon");
    } finally {
      setCouponLoading(false);
    }
  };

  const handleStartCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      alert("Please enter a valid email address to receive and access your download.");
      return;
    }

    setCheckoutLoading(true);
    try {
      const res = await fetch("/api/razorpay/payment-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          email,
          phone,
          name,
          couponCode: appliedCoupon?.code,
        }),
      });

      const data = await res.json();
      if (data.success && data.paymentLink) {
        window.location.href = data.paymentLink;
        return;
      }

      setModalOpen(true);
    } catch {
      setModalOpen(true);
    } finally {
      setCheckoutLoading(false);
    }
  };

  return (
    <div className="bg-paper-2 rounded-xl border border-rule p-5 sm:p-6 shadow-xs">
      {/* Price Header */}
      <div className="space-y-2 pb-4 border-b border-rule">
        <div className="flex items-center justify-between text-xs font-mono text-muted">
          <span>One-time payment</span>
          <span className="inline-flex items-center gap-1 text-[11px] bg-paper text-ink px-2 py-0.5 rounded border border-rule">
            <Download className="w-3 h-3 text-accent" />
            Instant Download
          </span>
        </div>

        <div className="flex items-baseline gap-2.5 pt-1 tabular-nums">
          <span className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            ₹{currentPayable}
          </span>
          {product.compareAtPrice && (
            <s className="font-sans text-sm sm:text-base text-muted line-through">
              ₹{product.compareAtPrice}
            </s>
          )}
          {discountPercent && (
            <span className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-paper px-1.5 py-0.5 rounded border border-rule">
              {discountPercent}% off
            </span>
          )}
        </div>

        {appliedCoupon && (
          <div className="flex items-center justify-between text-xs font-mono bg-paper text-ink-2 border border-rule px-2.5 py-1.5 rounded-lg mt-2">
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span>Coupon {appliedCoupon.code} applied (-₹{appliedCoupon.discount})</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setAppliedCoupon(null);
                setCouponCode("");
              }}
              className="text-muted hover:text-ink font-bold ml-2"
            >
              ×
            </button>
          </div>
        )}
      </div>

      {/* Checkout Form */}
      <form onSubmit={handleStartCheckout} className="pt-4 space-y-3.5">
        <div>
          <label className="block text-xs font-medium text-ink-2 mb-1">
            Email address <span className="text-muted font-normal">(for instant download &amp; receipt)</span>
          </label>
          <input
            type="email"
            required
            placeholder="your.email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg border border-rule bg-paper text-ink placeholder:text-muted/60 focus:outline-none focus:border-ink transition-colors"
          />
        </div>

        {/* Coupon Code Section */}
        <div className="pt-0.5">
          {!showCouponInput && !appliedCoupon ? (
            <button
              type="button"
              onClick={() => setShowCouponInput(true)}
              className="text-xs font-mono text-accent hover:underline flex items-center gap-1"
            >
              <Tag className="w-3 h-3" />
              <span>Have a coupon code?</span>
            </button>
          ) : (
            <div className="space-y-1.5">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. GATE20"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  className="flex-1 uppercase font-mono px-2.5 py-1.5 text-xs rounded-lg border border-rule bg-paper text-ink focus:outline-none focus:border-ink"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  disabled={couponLoading || !couponCode.trim()}
                  className="px-3 py-1.5 text-xs font-mono font-medium rounded-lg bg-ink text-paper hover:opacity-90 disabled:opacity-40"
                >
                  {couponLoading ? "..." : "Apply"}
                </button>
              </div>
              {couponError && (
                <p className="text-[11px] text-red-500 font-mono flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{couponError}</span>
                </p>
              )}
            </div>
          )}
        </div>

        {/* Buy Button */}
        <div className="pt-1.5 space-y-2.5">
          <button
            type="submit"
            disabled={checkoutLoading}
            className="btn-cobalt w-full py-3 rounded-lg font-medium text-sm shadow-xs disabled:opacity-50 cursor-pointer"
          >
            {checkoutLoading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Connecting to payment gateway...</span>
              </span>
            ) : (
              <span className="flex items-center justify-center gap-1.5">
                <span>Pay ₹{currentPayable} &amp; Download</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            )}
          </button>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted text-center font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-accent" />
            <span>Secured by Razorpay · UPI / Cards / Netbanking</span>
          </div>

          <p className="text-[11px] text-muted text-center">
            Files unlock immediately upon payment. 100% offline access.
          </p>
        </div>

        {/* Already bought link */}
        <div className="border-t border-rule pt-3 text-center">
          <Link
            href="/purchases"
            className="text-xs text-ink-2 hover:text-ink font-medium underline underline-offset-4"
          >
            Already bought? Access in my purchases
          </Link>
        </div>
      </form>

      {/* Razorpay simulation modal */}
      <RazorpayModal
        product={product}
        amount={currentPayable}
        discountAmount={appliedCoupon?.discount || 0}
        customerEmail={email}
        customerPhone={phone}
        customerName={name}
        couponCode={appliedCoupon?.code}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={(order, dlUrl) => {
          setCompletedOrder(order);
          setDownloadUrl(dlUrl);
        }}
      />
    </div>
  );
}
