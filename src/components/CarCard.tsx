"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import CarArt from "@/components/CarArt";
import { formatMileage, formatPrice } from "@/lib/cars";
import { fuelLabel } from "@/lib/labels";
import type { Car } from "@/types/car";

type CarCardProps = {
  car: Car;
  saved?: boolean;
  onToggleSaved?: (saved: boolean) => void;
};

/**
 * Atelier stock card. The heart is a sibling of the link, not nested inside it.
 */
export default function CarCard({ car, saved, onToggleSaved }: CarCardProps) {
  const [localSaved, setLocalSaved] = useState(false);
  const isSaved = saved ?? localSaved;
  const localPhoto = car.images.find((src) => src.startsWith("/"));
  const name = `${car.brand} ${car.model}`;

  function toggleSaved() {
    const next = !isSaved;
    if (saved === undefined) setLocalSaved(next);
    onToggleSaved?.(next);
  }

  return (
    <article className="group min-w-0">
      <div className="relative h-36 overflow-hidden rounded-[15px] bg-gradient-to-br from-[#d2d3c8] to-[#a5ada0] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_16px_34px_rgba(34,42,33,0.17)] sm:h-[170px]">
        {localPhoto ? (
          <Image
            src={localPhoto}
            alt={`${car.brand} ${car.model} na prodaju`}
            fill
            sizes="(max-width: 640px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <CarArt car={car} />
        )}
        <span className="absolute top-2.5 left-2.5 z-10 rounded-full bg-white/90 px-2 py-1 text-[9px] font-bold tracking-[0.08em] text-ink uppercase">
          Prodaja
        </span>
        <button
          type="button"
          aria-pressed={isSaved}
          aria-label={isSaved ? `Ukloni iz favorita ${name}` : `Spremi ${name}`}
          onClick={toggleSaved}
          className={`absolute top-2.5 right-2.5 z-10 grid h-8 w-8 place-items-center rounded-full text-base transition duration-200 active:scale-95 ${
            isSaved ? "scale-105 bg-lime text-lime-ink" : "bg-white/80 text-ink"
          }`}
        >
          {isSaved ? "♥" : "♡"}
        </button>
        <Link
          href={`/cars/${car.id}`}
          className="absolute inset-0 z-[1] rounded-[15px]"
          aria-label={`Otvori ${name}`}
        />
      </div>

      <div className="flex items-start justify-between gap-3 px-0.5 pt-3">
        <div>
          <h3 className="font-serif text-sm font-bold tracking-tight">
            <Link href={`/cars/${car.id}`} className="hover:underline">
              {name}
            </Link>
          </h3>
          <p className="mt-1 text-[10px] text-ink/60">
            {car.year}. · {formatMileage(car.mileage)} · {fuelLabel[car.fuelType]}
          </p>
        </div>
        <p className="font-serif text-[13px] font-bold whitespace-nowrap">
          {formatPrice(car.price)}
        </p>
      </div>
    </article>
  );
}
