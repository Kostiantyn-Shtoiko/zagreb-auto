"use client";

import { useEffect, useRef, useState } from "react";
import CarCard from "@/components/CarCard";
import type { BodyType, Car } from "@/types/car";

type Filter = "all" | Extract<BodyType, "sedan" | "suv">;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Sva vozila" },
  { id: "sedan", label: "Limuzine" },
  { id: "suv", label: "SUV" },
];

/**
 * Homepage stock. Body-type filters hide the other cards.
 * Hearts stay in this list so the status line can announce them.
 */
export default function StockGrid({ cars }: { cars: Car[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState("Spremite favorite za kasnije.");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    section.classList.add("js-motion");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.classList.add("stock-visible");
            observer.disconnect();
          }
        });
      },
      { threshold: 0.14 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const visible = cars.filter((car) => filter === "all" || car.bodyType === filter);
  const savedCount = Object.values(saved).filter(Boolean).length;

  return (
    <section ref={sectionRef} id="ponuda" className="pt-10">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-serif text-3xl font-medium tracking-[-0.055em] sm:text-[2.1rem]">
            Automobili na prodaju
          </h2>
          <p className="mt-2 text-xs text-ink/60">
            Odaberite vozilo i dogovorite kupnju. Najam ne nudimo.
          </p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter karoserije">
          {filters.map((item) => {
            const pressed = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => setFilter(item.id)}
                className={`rounded-full border px-3 py-2 text-[11px] font-semibold transition duration-200 hover:-translate-y-0.5 active:scale-95 ${
                  pressed
                    ? "border-lime bg-lime text-lime-ink"
                    : "border-ink/25 text-ink/60 hover:border-forest"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="py-8 text-sm text-ink/65" aria-live="polite">
          U ovoj kategoriji trenutačno nema vozila.
        </p>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-3.5 lg:grid-cols-3">
          {visible.map((car) => (
            <div key={car.id} className="stock-card">
              <CarCard
                car={car}
                saved={Boolean(saved[car.id])}
                onToggleSaved={(next) => {
                  setSaved((current) => ({ ...current, [car.id]: next }));
                  const count = next ? savedCount + 1 : Math.max(0, savedCount - 1);
                  setStatus(
                    next
                      ? `${car.brand} ${car.model} spremljen u favorite · ${count} spremljeno`
                      : `${car.brand} ${car.model} je uklonjen iz favorita.`,
                  );
                }}
              />
            </div>
          ))}
        </div>
      )}

      <p className="mt-4 min-h-5 text-[11px] text-ink/70" aria-live="polite">
        {status}
      </p>
    </section>
  );
}
