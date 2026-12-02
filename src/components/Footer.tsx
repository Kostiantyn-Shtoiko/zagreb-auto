import Link from "next/link";

/**
 * Site footer — contact details, quick links, and social placeholders.
 */
export default function Footer() {
  return (
    <footer className="mt-auto bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-3">
        {/* Brand + short blurb */}
        <div>
          <p className="text-lg font-bold text-white">
            Zagreb<span className="text-blue-400">Auto</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed">
            New and used cars in Zagreb. Transparent pricing, verified history,
            and friendly local service.
          </p>
        </div>

        {/* Contact details */}
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">
            Contact
          </h3>
          <ul className="space-y-1 text-sm">
            <li>Ilica 242, 10000 Zagreb</li>
            <li>
              <a href="tel:+38512345678" className="hover:text-blue-400">
                +385 1 234 5678
              </a>
            </li>
            <li>
              <a href="mailto:info@zagrebauto.hr" className="hover:text-blue-400">
                info@zagrebauto.hr
              </a>
            </li>
            <li className="pt-1 text-slate-400">Mon–Fri 08:00–18:00 · Sat 09:00–14:00</li>
          </ul>
        </div>

        {/* Quick links + social */}
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">
            Quick links
          </h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link href="/cars" className="hover:text-blue-400">
                Car catalog
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-blue-400">
                About us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-400">
                Contact
              </Link>
            </li>
          </ul>

          <div className="mt-4 flex gap-4 text-sm">
            <a href="#" aria-label="Facebook" className="hover:text-blue-400">
              Facebook
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-blue-400">
              Instagram
            </a>
            <a href="#" aria-label="YouTube" className="hover:text-blue-400">
              YouTube
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © 2026 ZagrebAuto. All rights reserved.
      </div>
    </footer>
  );
}
