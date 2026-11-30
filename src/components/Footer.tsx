import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-paper mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Main Info */}
          <div className="md:col-span-2 space-y-3">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-bold tracking-tight text-ink">
                gate2026
              </span>
            </Link>
            <p className="text-sm text-ink-2 max-w-sm leading-relaxed">
              Authentic GATE question patterns, predicted full mocks, and offline TCS iON CBT exam simulators. Instant download.
            </p>
            <div className="pt-1 flex items-center gap-2 text-xs font-mono text-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span>All payment methods verified via Razorpay</span>
            </div>
          </div>

          {/* Read Column */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-3 font-semibold">
              Read
            </h4>
            <ul className="space-y-2 text-xs text-ink-2">
              <li>
                <Link href="/browse" className="hover:text-ink transition-colors">
                  Browse catalog
                </Link>
              </li>
              <li>
                <Link href="/purchases" className="hover:text-ink transition-colors">
                  My purchases
                </Link>
              </li>
            </ul>
          </div>

          {/* Help Column */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-3 font-semibold">
              Support
            </h4>
            <ul className="space-y-2 text-xs text-ink-2">
              <li>
                <a href="mailto:lessgo.dsa@gmail.com" className="hover:text-ink transition-colors">
                  Contact support
                </a>
              </li>
              <li>
                <Link href="/purchases" className="hover:text-ink transition-colors">
                  Download recovery
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies Column */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-3 font-semibold">
              Policies
            </h4>
            <ul className="space-y-2 text-xs text-muted">
              <li>Terms &amp; conditions</li>
              <li>Privacy policy</li>
              <li>7-Day refund guarantee</li>
              <li>Instant delivery policy</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-rule mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-muted">
          <p>© 2026 gate2026. Made in India.</p>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-accent" />
              <span>Payments secured by Razorpay &amp; UPI</span>
            </span>
            <span>·</span>
            <span>Operated by gate2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
