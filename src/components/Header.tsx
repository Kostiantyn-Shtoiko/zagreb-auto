"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

// Main site navigation links
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/cars", label: "Catalog" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

/**
 * Dark header with logo, nav links, language switch (placeholder),
 * and a mobile hamburger menu.
 */
export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  // Placeholder only — real i18n comes later
  const [lang, setLang] = useState<"HR" | "EN">("EN");

  return (
    <header className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        {/* Brand / logo */}
        <Link href="/" className="text-xl font-bold tracking-tight">
          Zagreb<span className="text-blue-400">Auto</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-blue-400 ${
                pathname === link.href ? "text-blue-400" : "text-slate-200"
              }`}
            >
              {link.label}
            </Link>
          ))}

          {/* Language switch placeholder */}
          <div className="ml-2 flex overflow-hidden rounded border border-slate-600 text-xs">
            <button
              type="button"
              onClick={() => setLang("HR")}
              className={`px-2 py-1 ${lang === "HR" ? "bg-blue-600 text-white" : "text-slate-300"}`}
            >
              HR
            </button>
            <button
              type="button"
              onClick={() => setLang("EN")}
              className={`px-2 py-1 ${lang === "EN" ? "bg-blue-600 text-white" : "text-slate-300"}`}
            >
              EN
            </button>
          </div>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="block h-0.5 w-6 bg-white" />
          <span className="mt-1.5 block h-0.5 w-6 bg-white" />
          <span className="mt-1.5 block h-0.5 w-6 bg-white" />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <nav className="border-t border-slate-700 px-4 py-3 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block py-2 text-sm font-medium ${
                pathname === link.href ? "text-blue-400" : "text-slate-200"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2 flex overflow-hidden rounded border border-slate-600 text-xs w-fit">
            <button
              type="button"
              onClick={() => setLang("HR")}
              className={`px-2 py-1 ${lang === "HR" ? "bg-blue-600" : "text-slate-300"}`}
            >
              HR
            </button>
            <button
              type="button"
              onClick={() => setLang("EN")}
              className={`px-2 py-1 ${lang === "EN" ? "bg-blue-600" : "text-slate-300"}`}
            >
              EN
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
