import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/treatments", label: "Treatments" },
  { href: "/team", label: "Team" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const featuredTreatments = [
  "IASTM Therapy",
  "Chiropractic PT",
  "Dry Needling",
  "Cupping Therapy",
  "Myofascial Release",
];

export default function Footer() {
  return (
    <footer className="bg-surface-dark text-ink-on-dark-muted border-t border-line-dark">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] gap-12">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-flex bg-white rounded-xl px-3.5 py-2 mb-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <Image
                src="/asdf.png"
                alt="PhysioFitness Pain and Rehabilitation Center"
                width={160}
                height={63}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-[14px] leading-relaxed text-ink-on-dark-muted mb-6 max-w-xs">
              Assessment-led physiotherapy, pain rehabilitation, and supervised gym training in Birauta-17, Pokhara.
            </p>
            <div className="flex items-center gap-2">
              {[
                {
                  label: "Facebook",
                  href: "https://www.facebook.com/profile.php?id=61590686037398",
                  path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
                },
                {
                  label: "Instagram",
                  href: "https://www.instagram.com/physiofitnesspainandr.c/",
                  path: "M12 2.2c-2.7 0-3 0-4 .1-1.1 0-1.8.2-2.4.5-.7.3-1.3.7-1.8 1.3-.6.5-1 1.1-1.3 1.8-.3.6-.5 1.3-.5 2.4-.1 1-.1 1.3-.1 4s0 3 .1 4c0 1.1.2 1.8.5 2.4.3.7.7 1.3 1.3 1.8.5.6 1.1 1 1.8 1.3.6.3 1.3.5 2.4.5 1 .1 1.3.1 4 .1s3 0 4-.1c1.1 0 1.8-.2 2.4-.5.7-.3 1.3-.7 1.8-1.3.6-.5 1-1.1 1.3-1.8.3-.6.5-1.3.5-2.4.1-1 .1-1.3.1-4s0-3-.1-4c0-1.1-.2-1.8-.5-2.4-.3-.7-.7-1.3-1.3-1.8-.5-.6-1.1-1-1.8-1.3-.6-.3-1.3-.5-2.4-.5-1-.1-1.3-.1-4-.1zm0 1.8c2.7 0 3 0 4 .1.9 0 1.4.2 1.8.3.5.2.8.4 1.1.7.3.3.6.6.7 1.1.1.4.3.9.3 1.8.1 1 .1 1.3.1 4s0 3-.1 4c0 .9-.2 1.4-.3 1.8-.2.5-.4.8-.7 1.1-.3.3-.6.6-1.1.7-.4.1-.9.3-1.8.3-1 .1-1.3.1-4 .1s-3 0-4-.1c-.9 0-1.4-.2-1.8-.3-.5-.2-.8-.4-1.1-.7-.3-.3-.6-.6-.7-1.1-.1-.4-.3-.9-.3-1.8-.1-1-.1-1.3-.1-4s0-3 .1-4c0-.9.2-1.4.3-1.8.2-.5.4-.8.7-1.1.3-.3.6-.6 1.1-.7.4-.1.9-.3 1.8-.3 1-.1 1.3-.1 4-.1zm0 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM18.4 6.8a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0z",
                },
                {
                  label: "TikTok",
                  href: "https://www.tiktok.com/@physiofitness8",
                  path: "M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.59c.27 0 .53.04.78.12V9.77a5.76 5.76 0 0 0-.78-.05 5.68 5.68 0 1 0 5.68 5.68V9.16a7.3 7.3 0 0 0 4.24 1.37V7.44a4.28 4.28 0 0 1-3.18-1.62z",
                },
              ].map(({ label, href, path }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-surface-dark-card border border-line-dark grid place-items-center text-ink-on-dark-muted hover:text-white hover:border-white/30 transition-colors duration-150"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h5 className="text-ink-on-dark text-[13px] font-medium mb-4">Navigation</h5>
            <div className="space-y-2">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="block text-[14px] text-ink-on-dark-muted hover:text-white transition-colors duration-150"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Treatments */}
          <div>
            <h5 className="text-ink-on-dark text-[13px] font-medium mb-4">Treatments</h5>
            <div className="space-y-2">
              {featuredTreatments.map((t) => (
                <Link
                  key={t}
                  href="/treatments"
                  className="block text-[14px] text-ink-on-dark-muted hover:text-white transition-colors duration-150"
                >
                  {t}
                </Link>
              ))}
            </div>
          </div>

          {/* Clinic Contact */}
          <div>
            <h5 className="text-ink-on-dark text-[13px] font-medium mb-4">Clinic</h5>
            <div className="space-y-3 text-[14px]">
              <a
                href="tel:+977061451237"
                className="flex items-start gap-2.5 text-ink-on-dark-muted hover:text-white transition-colors duration-150 font-mono tabular-nums"
              >
                <Phone className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.5} />
                +977 061-451237
              </a>
              <a
                href="mailto:physiofitnesspain@gmail.com"
                className="flex items-start gap-2.5 text-ink-on-dark-muted hover:text-white transition-colors duration-150 break-all"
              >
                <Mail className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.5} />
                physiofitnesspain@gmail.com
              </a>
              <Link
                href="/contact"
                className="flex items-start gap-2.5 text-ink-on-dark-muted hover:text-white transition-colors duration-150"
              >
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.5} />
                <span>Birauta-17, Pokhara 33700</span>
              </Link>
              <div className="flex items-start gap-2.5 text-ink-on-dark-muted pt-1">
                <Clock className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.5} />
                <div className="font-mono tabular-nums text-[13px] space-y-0.5">
                  <div>Mon–Fri · 07:00 – 21:00</div>
                  <div>Saturday · 09:00 – 21:00</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-line-dark flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-[13px] text-ink-on-dark-muted">
          <span>© 2026 PhysioFitness Pain and Rehabilitation Center</span>
          <span>A unit of Physiobic Healthcare Pvt. Ltd.</span>
        </div>
      </div>
    </footer>
  );
}
