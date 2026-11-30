"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Download, CheckCircle2, ArrowRight, AlertCircle } from "lucide-react";
import { Order, DigitalProduct } from "@/lib/types";

interface EnrichedOrder extends Order {
  product?: DigitalProduct;
  downloadUrl: string;
}

export default function PurchasesPage() {
  const [email, setEmail] = useState("");
  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [orders, setOrders] = useState<EnrichedOrder[]>([]);
  const [error, setError] = useState("");
  const [successToken, setSuccessToken] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const token = params.get("token");
      const urlEmail = params.get("email");
      if (token) setSuccessToken(token);
      if (urlEmail) {
        setEmail(urlEmail);
        fetch("/api/purchases", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: urlEmail }),
        })
          .then((r) => r.json())
          .then((data) => {
            if (data.success && data.orders) {
              setOrders(data.orders);
              setSearched(true);
            }
          })
          .catch(() => {});
      }
    }
  }, []);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/purchases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          orderOrPaymentId: orderId.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to search purchases");
      }

      setOrders(data.orders || []);
      setSearched(true);
    } catch (err: any) {
      setError(err.message || "Could not retrieve purchases");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <Navbar />

      <main className="flex-1 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Header */}
          <div className="max-w-2xl space-y-2">
            <span className="meta-tag block">LIBRARY</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              My Purchases
            </h1>
            <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
              Retrieve and download your digital study materials at any time.
              Enter the email address used during payment.
            </p>
          </div>

          {/* Success Banner from Razorpay Payment Link redirect */}
          {successToken && (
            <div className="p-4 sm:p-5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 space-y-2.5">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Payment verified. Your download is ready.</span>
              </div>
              <p className="text-xs text-ink-2 leading-relaxed">
                Your purchase has been verified and registered to your email. Click below to begin your download.
              </p>
              <div className="pt-1">
                <a
                  href={`/api/download/${successToken}`}
                  download
                  className="btn-cobalt inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Package</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* Lookup Form */}
          <form
            onSubmit={handleLookup}
            className="p-5 sm:p-6 rounded-xl border border-rule bg-paper-2 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-ink-2 mb-1">
                  Email address
                </label>
                <input
                  type="email"
                  required
                  placeholder="student@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-rule bg-paper text-ink focus:outline-none focus:border-ink transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-2 mb-1">
                  Order / Payment ID <span className="text-muted font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. BD-904128 or pay_..."
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-rule bg-paper text-ink font-mono focus:outline-none focus:border-ink transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
              <span className="text-[11px] text-muted font-mono">
                Downloads unlock instantly and remain available offline forever.
              </span>

              <button
                type="submit"
                disabled={loading}
                className="btn-ink text-xs py-2 px-4 rounded-lg w-full sm:w-auto font-medium"
              >
                {loading ? "Searching..." : "Find Purchases"}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {error && (
              <p className="text-xs text-red-500 font-mono flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{error}</span>
              </p>
            )}
          </form>

          {/* Results List */}
          {searched && (
            <div className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-rule pb-2.5">
                <h2 className="font-serif text-xl font-bold text-ink">
                  Found {orders.length} {orders.length === 1 ? "purchase" : "purchases"}
                </h2>
                <span className="text-xs font-mono text-muted">{email}</span>
              </div>

              {orders.length === 0 ? (
                <div className="py-10 text-center rounded-xl border border-rule bg-paper-2 space-y-1.5">
                  <p className="font-serif text-lg text-ink">No purchases found</p>
                  <p className="text-xs text-muted max-w-md mx-auto">
                    We could not locate an order under this email address. Please verify the email on your Razorpay receipt.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-4 sm:p-5 rounded-xl border border-rule bg-paper flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="w-14 h-18 rounded-lg overflow-hidden border border-rule bg-paper-2 shrink-0">
                          <img
                            src={order.product?.coverUrl || "/covers/nat-master.svg"}
                            alt={order.productTitle}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-paper border border-rule px-1.5 py-0.5 rounded">
                            Verified purchase
                          </span>
                          <h3 className="font-serif text-base font-bold text-ink">
                            {order.productTitle}
                          </h3>
                          <p className="text-xs font-mono text-muted tabular-nums">
                            Order {order.id} · Ref: {order.paymentId} · Downloaded {order.downloadCount} times
                          </p>
                          <p className="text-xs text-ink-2 tabular-nums">
                            {new Date(order.createdAt).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })} · ₹{order.amount}
                          </p>
                        </div>
                      </div>

                      {/* Download CTA */}
                      <div className="w-full sm:w-auto flex sm:flex-col gap-1.5">
                        <a
                          href={order.downloadUrl}
                          download
                          className="btn-cobalt text-xs py-2 px-3.5 rounded-lg flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download</span>
                        </a>

                        <span className="text-[10px] font-mono text-muted text-center hidden sm:block">
                          Lifetime access
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
