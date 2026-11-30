"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-md border-b border-rule">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-serif text-xl font-bold tracking-tight text-ink">
              gate2026
            </span>
            <span className="text-[10px] font-mono text-muted border border-rule px-1.5 py-0.5 rounded">
              STORE
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-5 text-sm text-ink-2">
            <Link
              href="/browse"
              className="hover:text-ink transition-colors"
            >
              Browse
            </Link>
          </nav>
        </div>

        {/* Right Navigation */}
        <div className="hidden sm:flex items-center gap-3">
          <ThemeToggle />

          <Link
            href="/purchases"
            className="text-xs text-ink-2 hover:text-ink px-2.5 py-1.5 transition-colors font-medium"
          >
            My purchases
          </Link>

          <Link
            href="/browse"
            className="btn-ink text-xs py-1.5 px-3.5 rounded-lg"
          >
            <span>Browse PDFs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile menu button & toggle */}
        <div className="flex sm:hidden items-center gap-1.5">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-ink hover:bg-paper-2 rounded-md"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-rule bg-paper px-4 py-3 space-y-2">
          <Link
            href="/browse"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-ink font-medium text-sm py-1"
          >
            Browse all PDFs
          </Link>
          <Link
            href="/purchases"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-ink font-medium text-sm py-1"
          >
            My purchases
          </Link>
        </div>
      )}
    </header>
  );
}
