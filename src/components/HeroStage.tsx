"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { formatPrice } from "@/lib/cars";
import type { Car } from "@/types/car";

const perks = [
  "PRODAJA AUTOMOBILA",
  "CIJENA U EURIMA",
  "KUPNJA, NE NAJAM",
  "TESTNA VOŽNJA PRIJE KUPNJE",
  "ZAMJENA VOZILA",
];

/**
 * Forest hero. The car tilts toward the pointer only on a fine mouse,
 * and only when the visitor has not asked for reduced motion.
 */
export default function HeroStage({ car }: { car: Car }) {
  const rootRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const visual = visualRef.current;
    if (!root || !visual) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) root.classList.add("is-ready");

    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine || reduce) return;

    function onMove(event: PointerEvent) {
      const rect = visual!.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      visual!.style.setProperty("--light-x", `${Math.round(x * 100)}%`);
      visual!.style.setProperty("--light-y", `${Math.round(y * 100)}%`);
      visual!.style.setProperty("--tilt-x", `${((x - 0.5) * 8).toFixed(2)}deg`);
      visual!.style.setProperty("--tilt-y", `${((0.5 - y) * 5).toFixed(2)}deg`);
    }

    function onLeave() {
      visual!.style.removeProperty("--light-x");
      visual!.style.removeProperty("--light-y");
      visual!.style.removeProperty("--tilt-x");
      visual!.style.removeProperty("--tilt-y");
    }

    visual.addEventListener("pointermove", onMove);
    visual.addEventListener("pointerleave", onLeave);
    return () => {
      visual.removeEventListener("pointermove", onMove);
      visual.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section ref={rootRef}>
      <div className="grid min-h-[450px] items-center gap-6 rounded-[26px] bg-forest px-6 py-8 text-[#f4f0e5] sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
        <div>
          <p className="hero-rise mb-4 flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] uppercase opacity-70">
            <i className="block h-1.5 w-1.5 rounded-full bg-current" />
            Prodaja rabljenih automobila · Zagreb
          </p>
          <h1 className="hero-rise max-w-xl font-serif text-[2.4rem] leading-[0.98] font-medium tracking-[-0.075em] sm:text-6xl lg:text-7xl [animation-delay:80ms]">
            Kupite svoj <em className="hero-accent">sljedeći automobil.</em>
          </h1>
          <p className="hero-rise mt-5 max-w-sm text-sm leading-relaxed text-[#f4f0e5]/75 [animation-delay:220ms]">
            Svako vozilo je na prodaju, s cijenom u eurima. Nema najma: auto
            prelazi u vaše vlasništvo.
          </p>
          <Link
            href="/#ponuda"
            className="hero-rise mt-6 inline-flex items-center gap-2 rounded-full bg-lime px-4 py-3 text-xs font-bold text-lime-ink transition duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] [animation-delay:340ms]"
          >
            Pogledajte ponudu <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div
          ref={visualRef}
          className="hero-visual relative min-h-[250px] overflow-hidden rounded-[22px] lg:min-h-[330px]"
          role="img"
          aria-label={`${car.brand} ${car.model} na prodaju`}
        >
          <div className="hero-car absolute inset-0">
            <Image
              src={car.images[0]}
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
          <p className="absolute bottom-4 left-5 z-[2] text-[10px] tracking-[0.1em] text-white uppercase">
            Na prodaju · {car.brand} {car.model} · {car.year}. · {formatPrice(car.price)}
          </p>
        </div>
      </div>

      <div className="mt-4 overflow-hidden border-y border-forest/15 py-3 text-[9px] font-bold tracking-[0.2em] text-[#3d4a38]">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <span key={copy} className="flex gap-7" aria-hidden={copy === 1}>
              {perks.map((perk) => (
                <span key={perk} className="flex items-center gap-7">
                  {perk}
                  <i className="text-forest not-italic">✳</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
