"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/lib/site";

const navLinks = [
  { href: "/cars", label: "Automobili" },
  { href: "/about", label: "O nama" },
  { href: "/contact", label: "Kontakt" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-40 mx-auto flex max-w-[1160px] items-center justify-between gap-3 bg-paper/90 px-4 py-4 backdrop-blur-md sm:px-6">
      <Link href="/" className="flex items-center gap-2.5 font-serif text-sm font-extrabold tracking-[-0.06em] sm:text-base">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-forest text-xs font-bold text-lime">
          {site.mark}
        </span>
        <span className="max-[359px]:hidden">{site.name.toUpperCase()}</span>
      </Link>

      <nav className="hidden items-center gap-7 md:flex" aria-label="Glavna navigacija">
        {navLinks.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`text-xs font-semibold transition hover:opacity-100 ${
                active ? "opacity-100" : "opacity-70"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-2">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full border border-[#6f766b] px-3 py-2.5 text-[10px] font-bold whitespace-nowrap transition duration-200 hover:-translate-y-0.5 active:scale-[0.98] sm:px-4 sm:text-xs"
        >
          <span className="sm:hidden">Razgled</span>
          <span className="hidden sm:inline">Dogovorite razgled</span>
          <span aria-hidden="true">↗</span>
        </Link>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-lg md:hidden"
          aria-label={menuOpen ? "Zatvori izbornik" : "Otvori izbornik"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="absolute top-[4.5rem] right-4 left-4 z-30 rounded-2xl border border-ink/10 bg-paper p-4 shadow-lg md:hidden"
          aria-label="Mobilna navigacija"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2 font-serif text-2xl tracking-tight"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
