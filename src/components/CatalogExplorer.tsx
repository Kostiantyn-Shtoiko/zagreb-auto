"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import CarCard from "@/components/CarCard";
import {
  filterCars,
  filtersFromParams,
  getAllCars,
  getBrands,
  type CarSort,
} from "@/lib/cars";
import { bodyLabel, fuelLabel, gearLabel } from "@/lib/labels";
import type { BodyType, FuelType, Transmission } from "@/types/car";

const fuelOptions: FuelType[] = ["Petrol", "Diesel", "Hybrid", "Electric"];
const gearOptions: Transmission[] = ["Manual", "Automatic"];

const bodyOptions: BodyType[] = ["sedan", "suv", "hatchback", "wagon"];

const sortOptions: { value: CarSort; label: string }[] = [
  { value: "newest", label: "Najnovija godina" },
  { value: "price-asc", label: "Cijena, niža prva" },
  { value: "price-desc", label: "Cijena, viša prva" },
  { value: "mileage", label: "Najmanje kilometara" },
];

const chipClass = (active: boolean) =>
  `rounded-full border px-3 py-2 text-[11px] font-semibold transition duration-200 hover:-translate-y-0.5 active:scale-95 ${
    active
      ? "border-lime bg-lime text-lime-ink"
      : "border-ink/25 text-ink/65 hover:border-forest"
  }`;

/**
 * Catalog with live filters. The query string stays shareable:
 * /cars?brand=BMW&maxPrice=25000&year=2020
 */
export default function CatalogExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const filters = filtersFromParams(searchParams);
  const cars = filterCars(getAllCars(), filters);
  const brands = getBrands();

  function update(key: string, value: string) {
    const next = new URLSearchParams(searchParams.toString());
    if (value.trim() === "") next.delete(key);
    else next.set(key, value);
    const query = next.toString();
    router.replace(query ? `/cars?${query}` : "/cars", { scroll: false });
  }

  function toggle(key: string, value: string, current?: string) {
    update(key, current === value ? "" : value);
  }

  function clearAll() {
    router.replace("/cars", { scroll: false });
  }

  const active = [
    filters.brand,
    filters.bodyType ? bodyLabel[filters.bodyType] : undefined,
    filters.fuelType ? fuelLabel[filters.fuelType] : undefined,
    filters.transmission ? gearLabel[filters.transmission] : undefined,
    filters.minPrice != null ? `od ${filters.minPrice} €` : undefined,
    filters.maxPrice != null ? `do ${filters.maxPrice} €` : undefined,
    filters.minYear != null ? `od ${filters.minYear}.` : undefined,
    filters.maxYear != null ? `do ${filters.maxYear}.` : undefined,
    filters.maxMileage != null ? `do ${filters.maxMileage} km` : undefined,
  ].filter(Boolean);

  const panel = (
    <div className="space-y-8">
      <label className="block">
        <span className="text-[10px] tracking-[0.22em] text-mist uppercase">
          Sortiranje
        </span>
        <select
          value={filters.sort}
          onChange={(event) => update("sort", event.target.value)}
          className="mt-2 w-full border border-ink/15 bg-paper px-3 py-3 text-sm outline-none transition focus:border-brass"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <fieldset>
        <legend className="text-[10px] tracking-[0.22em] text-mist uppercase">
          Marka
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {brands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => toggle("brand", brand, filters.brand)}
              className={chipClass(filters.brand === brand)}
            >
              {brand}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-[10px] tracking-[0.22em] text-mist uppercase">
          Karoserija
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {bodyOptions.map((body) => (
            <button
              key={body}
              type="button"
              aria-pressed={filters.bodyType === body}
              onClick={() => toggle("body", body, filters.bodyType)}
              className={chipClass(filters.bodyType === body)}
            >
              {bodyLabel[body]}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-[10px] tracking-[0.22em] text-mist uppercase">
          Gorivo
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {fuelOptions.map((fuel) => (
            <button
              key={fuel}
              type="button"
              onClick={() => toggle("fuel", fuel, filters.fuelType)}
              className={chipClass(filters.fuelType === fuel)}
            >
              {fuelLabel[fuel]}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-[10px] tracking-[0.22em] text-mist uppercase">
          Mjenjač
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {gearOptions.map((gear) => (
            <button
              key={gear}
              type="button"
              onClick={() => toggle("transmission", gear, filters.transmission)}
              className={chipClass(filters.transmission === gear)}
            >
              {gearLabel[gear]}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-2 gap-4">
        <NumberField
          label="Cijena od €"
          name="minPrice"
          value={searchParams.get("minPrice") ?? ""}
          onChange={(value) => update("minPrice", value)}
        />
        <NumberField
          label="Cijena do €"
          name="maxPrice"
          value={searchParams.get("maxPrice") ?? ""}
          onChange={(value) => update("maxPrice", value)}
        />
        <NumberField
          label="Godina od"
          name="year"
          value={searchParams.get("year") ?? ""}
          onChange={(value) => update("year", value)}
        />
        <NumberField
          label="Godina do"
          name="yearTo"
          value={searchParams.get("yearTo") ?? ""}
          onChange={(value) => update("yearTo", value)}
        />
      </div>

      <NumberField
        label="Najviše km"
        name="maxKm"
        value={searchParams.get("maxKm") ?? ""}
        onChange={(value) => update("maxKm", value)}
      />

      {active.length > 0 && (
        <button
          type="button"
          onClick={clearAll}
          className="text-[11px] tracking-[0.2em] text-brass uppercase transition hover:text-ink active:scale-95"
        >
          Očisti filtere
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-12 lg:py-16">
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="w-full border border-ink bg-ink px-4 py-3 text-[11px] tracking-[0.22em] text-paper uppercase transition hover:bg-brass hover:text-ink active:scale-[0.98]"
        >
          {open ? "Sakrij filtere" : "Filteri"}
          {active.length > 0 ? ` · ${active.length}` : ""}
        </button>
        {open && <div className="mt-6 border border-ink/10 bg-sand p-5">{panel}</div>}
      </div>

      <aside className="hidden lg:col-span-4 lg:block">
        <div className="sticky top-24 border border-ink/10 bg-sand p-6">{panel}</div>
      </aside>

      <section className="lg:col-span-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.28em] text-forest uppercase">
              Na prodaju
            </p>
            <h1 className="mt-2 font-serif text-4xl tracking-tight sm:text-5xl">
              {cars.length} {cars.length === 1 ? "automobil" : "automobila"}
            </h1>
          </div>
        </div>

        {active.length > 0 && (
          <p className="mb-6 text-sm text-mist">{active.join(" · ")}</p>
        )}

        {cars.length === 0 ? (
          <div className="border border-ink/10 px-6 py-16 text-center">
            <p className="font-serif text-3xl">Nema pogodaka.</p>
            <p className="mt-2 text-sm text-mist">
              Olabavite filter ili ih očistite i krenite ispočetka.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-6 border border-ink px-5 py-3 text-[11px] tracking-[0.2em] uppercase transition hover:-translate-y-0.5 hover:bg-ink hover:text-paper active:scale-95"
            >
              Očisti filtere
            </button>
          </div>
        ) : (
          <div className="grid gap-10 sm:grid-cols-2">
            {cars.map((car, index) => (
              <div
                key={car.id}
                className="rise-in"
                style={{ animationDelay: `${index * 35}ms` }}
              >
                <CarCard car={car} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function NumberField({
  label,
  name,
  value,
  onChange,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-[10px] tracking-[0.22em] text-mist uppercase">
        {label}
      </span>
      <input
        type="number"
        name={name}
        min={0}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-sm outline-none transition focus:border-brass"
      />
    </label>
  );
}
