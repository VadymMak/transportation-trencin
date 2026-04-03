"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { COMPANY } from "@/lib/constants";

export default function Header() {
  const t = useTranslations();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const locale = pathname.split("/")[1] ?? "sk";

  const navItems = [
    { href: "#routes", label: t("nav.routes") },
    { href: "#why-us", label: t("nav.whyUs") },
    { href: "#bus", label: t("nav.bus") },
    { href: "#reviews", label: t("nav.reviews") },
    { href: "#faq", label: t("nav.faq") },
    { href: "#contact", label: t("nav.contact") },
  ];

  const locales: Array<{ code: string; label: string }> = [
    { code: "sk", label: "SK" },
    { code: "en", label: "EN" },
    { code: "uk", label: "UA" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-primary-dark shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-2 text-white font-bold text-xl">
            <span className="text-accent">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect x="2" y="8" width="24" height="14" rx="3" fill="currentColor" opacity="0.9"/>
                <circle cx="8" cy="22" r="3" fill="#1e3a5f" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="20" cy="22" r="3" fill="#1e3a5f" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="2" y="10" width="8" height="6" rx="1" fill="#1e3a5f" opacity="0.6"/>
                <rect x="12" y="10" width="8" height="6" rx="1" fill="#1e3a5f" opacity="0.6"/>
              </svg>
            </span>
            <span>{COMPANY.name}</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-slate-200 hover:text-accent text-sm font-medium transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: phones + locale switcher */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={`tel:${COMPANY.phonesk.replace(/\s/g, "")}`}
              className="text-accent font-semibold text-sm hover:text-accent-dark transition-colors"
            >
              {COMPANY.phonesk}
            </a>
            <div className="flex items-center gap-1">
              {locales.map((loc) => (
                <Link
                  key={loc.code}
                  href={`/${loc.code}`}
                  className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
                    locale === loc.code
                      ? "bg-accent text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {loc.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile burger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-primary-dark border-t border-slate-700 px-4 pb-4">
          <nav className="flex flex-col gap-3 pt-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-slate-200 hover:text-accent text-sm font-medium transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-700">
            <a
              href={`tel:${COMPANY.phonesk.replace(/\s/g, "")}`}
              className="text-accent font-semibold text-sm"
            >
              {COMPANY.phonesk}
            </a>
            <div className="flex gap-1 ml-auto">
              {locales.map((loc) => (
                <Link
                  key={loc.code}
                  href={`/${loc.code}`}
                  className={`px-2 py-1 text-xs font-medium rounded ${
                    locale === loc.code ? "bg-accent text-white" : "text-slate-300"
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {loc.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
