"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, X, Menu, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/treatments", label: "Treatments" },
  { href: "/team", label: "Team" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handle = setTimeout(() => {
      setMobileOpen(false);
    }, 0);
    return () => clearTimeout(handle);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header className="bg-surface-card/95 backdrop-blur-sm border-b border-line-hairline sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16 gap-6">
          {/* Brand logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/30"
          >
            <Image
              src="/asdf.png"
              alt="PhysioFitness Pain and Rehabilitation Center"
              width={160}
              height={63}
              priority
              className="h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {navLinks.map(({ href, label }) => {
              const isActive =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative py-2 text-[14px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/30 rounded-sm ${
                    isActive
                      ? "text-ink-primary"
                      : "text-ink-muted hover:text-ink-primary"
                  }`}
                >
                  {label}
                  {isActive && (
                    <span
                      className="absolute left-0 right-0 -bottom-[1px] h-0.5 bg-accent-blue rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop actions: 1 quiet link + 1 primary button */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href="tel:+977061451237"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-ink-secondary hover:text-ink-primary transition-colors duration-150 font-mono tabular-nums px-2 py-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/30"
            >
              <Phone className="w-4 h-4 text-ink-muted" strokeWidth={1.5} />
              061-451237
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg px-4 h-9 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/40"
            >
              Book assessment
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <button
            type="button"
            className="lg:hidden p-2 -mr-2 text-ink-primary rounded-lg hover:bg-surface-raised transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/30"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile drawer (kept outside header so backdrop-blur never traps fixed positioning) */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!mobileOpen}
        className={`lg:hidden fixed inset-0 z-50 flex overflow-hidden transition-opacity duration-200 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-surface-dark/40"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />

        <div
          className={`relative ml-auto w-72 max-w-[85vw] h-dvh bg-surface-card border-l border-line-hairline flex flex-col shadow-[0_8px_24px_rgba(11,31,51,0.12)] transition-transform duration-200 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
          style={{ transitionTimingFunction: "var(--ease-clinical)" }}
        >
          <div className="h-16 px-6 flex items-center justify-between border-b border-line-hairline shrink-0">
            <span className="text-[14px] font-medium text-ink-primary">
              Menu
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="p-2 -mr-2 text-ink-muted hover:text-ink-primary rounded-lg hover:bg-surface-raised transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/30"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto p-6 space-y-1">
            {navLinks.map(({ href, label }) => {
              const isActive =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-3 h-10 rounded-lg text-[15px] font-medium transition-colors duration-150 ${
                    isActive
                      ? "bg-accent-blue-soft text-accent-blue"
                      : "text-ink-secondary hover:bg-surface-raised hover:text-ink-primary"
                  }`}
                >
                  {label}
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="p-6 border-t border-line-hairline space-y-3 shrink-0">
            <a
              href="tel:+977061451237"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 bg-surface-raised border border-line-hairline text-ink-primary rounded-lg h-10 text-[13px] font-mono tabular-nums font-medium hover:bg-line-hairline/50 transition-colors duration-150"
            >
              <Phone className="w-4 h-4 text-ink-muted" strokeWidth={1.5} />
              +977 061-451237
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg h-10 text-[13px] font-medium transition-colors duration-150"
            >
              Book assessment
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
