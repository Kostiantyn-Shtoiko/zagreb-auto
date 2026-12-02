"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { GallerySlide } from "@/lib/gallery";

type CarGalleryProps = {
  slides: GallerySlide[];
  vehicleName: string;
};

export default function CarGallery({ slides, vehicleName }: CarGalleryProps) {
  const [index, setIndex] = useState(0);
  const count = slides.length;
  const active = slides[index] ?? slides[0];

  const go = useCallback(
    (next: number) => {
      if (count < 1) return;
      setIndex((next + count) % count);
    },
    [count],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") go(index - 1);
      if (e.key === "ArrowRight") go(index + 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index, count]);

  if (!active) return null;

  return (
    <div
      className="car-gallery block"
      aria-roledescription="carousel"
      aria-label={`Fotografije: ${vehicleName}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-sand">
        <Image
          key={`${active.src}-${index}`}
          src={active.src}
          alt={active.alt}
          fill
          priority={index === 0}
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover transition duration-500"
          style={
            active.objectPosition
              ? { objectPosition: active.objectPosition }
              : undefined
          }
        />

        {count > 1 ? (
          <>
            <button
              type="button"
              className="car-gallery-nav car-gallery-nav--prev"
              onClick={() => go(index - 1)}
              aria-label="Prethodna fotografija"
            >
              ‹
            </button>
            <button
              type="button"
              className="car-gallery-nav car-gallery-nav--next"
              onClick={() => go(index + 1)}
              aria-label="Sljedeća fotografija"
            >
              ›
            </button>
            <p
              className="absolute bottom-3 left-3 rounded-full bg-forest/88 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-[#f4f0e5] uppercase backdrop-blur-sm"
              aria-live="polite"
            >
              {active.caption} · {index + 1}/{count}
            </p>
          </>
        ) : null}
      </div>

      {count > 1 ? (
        <ul className="mt-3 flex gap-2 overflow-x-auto pb-1" role="tablist">
          {slides.map((slide, i) => {
            const isActive = i === index;
            return (
              <li key={`${slide.src}-${i}`} role="presentation">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${slide.caption}, fotografija ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`car-gallery-thumb relative h-14 w-[4.5rem] shrink-0 overflow-hidden rounded-xl border-2 transition ${
                    isActive
                      ? "border-forest shadow-[0_6px_16px_rgba(37,55,46,0.22)]"
                      : "border-transparent opacity-80 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt=""
                    fill
                    sizes="72px"
                    className="object-cover"
                    style={
                      slide.objectPosition
                        ? { objectPosition: slide.objectPosition }
                        : undefined
                    }
                  />
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}