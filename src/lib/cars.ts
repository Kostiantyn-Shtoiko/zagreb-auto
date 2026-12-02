// Data access layer for cars.
// Today it reads from a local JSON file.
// Later you can swap the body of these functions to call a real database
// without changing any page or component that imports them.

import carsData from "@/data/cars.json";
import type { BodyType, Car, FuelType, Transmission } from "@/types/car";

const bodyTypeById: Record<string, BodyType> = {
  "1": "hatchback",
  "2": "sedan",
  "3": "wagon",
  "4": "sedan",
  "5": "hatchback",
  "6": "sedan",
  "7": "hatchback",
  "8": "suv",
  "9": "suv",
  "10": "sedan",
  "11": "hatchback",
  "12": "suv",};

export type CarSort = "newest" | "price-asc" | "price-desc" | "mileage";

export type CarFilters = {
  brand?: string;
  fuelType?: FuelType;
  transmission?: Transmission;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  maxMileage?: number;
  bodyType?: BodyType;
  sort: CarSort;
};

const fuels: FuelType[] = ["Petrol", "Diesel", "Hybrid", "Electric"];
const gears: Transmission[] = ["Manual", "Automatic"];
const sorts: CarSort[] = ["newest", "price-asc", "price-desc", "mileage"];

// Cast once — JSON has no TypeScript types by itself
const cars: Car[] = (carsData as Omit<Car, "bodyType">[]).map((car) => ({
  ...car,
  bodyType: bodyTypeById[car.id] ?? "hatchback",
}));

/** Return every car in the inventory */
export function getAllCars(): Car[] {
  return cars;
}

/** Return a single car by id, or undefined if not found */
export function getCarById(id: string): Car | undefined {
  return cars.find((car) => car.id === id);
}

/** Return the first N cars for the home page "featured" section */
export function getFeaturedCars(limit = 3): Car[] {
  return cars.slice(0, limit);
}

/** Unique brand names — useful for filter dropdowns */
export function getBrands(): string[] {
  const brands = cars.map((car) => car.brand);
  return [...new Set(brands)].sort();
}

function readNumber(value: string | null): number | undefined {
  if (value == null || value.trim() === "") return undefined;
  const number = Number(value);
  return Number.isFinite(number) ? number : undefined;
}

function isFuel(value: string | null): value is FuelType {
  return fuels.includes(value as FuelType);
}

function isGear(value: string | null): value is Transmission {
  return gears.includes(value as Transmission);
}

function isSort(value: string | null): value is CarSort {
  return sorts.includes(value as CarSort);
}

function isBody(value: string | null): value is BodyType {
  return value === "sedan" || value === "suv" || value === "hatchback" || value === "wagon";
}

/** Read the catalog query string. Empty fields are ignored. */
export function filtersFromParams(params: {
  get(key: string): string | null;
}): CarFilters {
  const brand = params.get("brand")?.trim();
  const fuel = params.get("fuel");
  const gear = params.get("transmission");
  const sort = params.get("sort");
  const body = params.get("body");

  return {
    brand: brand ? brand : undefined,
    fuelType: isFuel(fuel) ? fuel : undefined,
    transmission: isGear(gear) ? gear : undefined,
    minPrice: readNumber(params.get("minPrice")),
    maxPrice: readNumber(params.get("maxPrice")),
    minYear: readNumber(params.get("year")),
    maxYear: readNumber(params.get("yearTo")),
    maxMileage: readNumber(params.get("maxKm")),
    bodyType: isBody(body) ? body : undefined,
    sort: isSort(sort) ? sort : "newest",
  };
}

/** Apply catalog filters without changing the original list. */
export function filterCars(source: Car[], filters: CarFilters): Car[] {
  const matched = source.filter((car) => {
    if (filters.brand && car.brand !== filters.brand) return false;
    if (filters.fuelType && car.fuelType !== filters.fuelType) return false;
    if (filters.transmission && car.transmission !== filters.transmission) {
      return false;
    }
    if (filters.bodyType && car.bodyType !== filters.bodyType) return false;
    if (filters.minPrice != null && car.price < filters.minPrice) return false;
    if (filters.maxPrice != null && car.price > filters.maxPrice) return false;
    if (filters.minYear != null && car.year < filters.minYear) return false;
    if (filters.maxYear != null && car.year > filters.maxYear) return false;
    if (filters.maxMileage != null && car.mileage > filters.maxMileage) {
      return false;
    }
    return true;
  });

  matched.sort((a, b) => {
    if (filters.sort === "price-asc") return a.price - b.price;
    if (filters.sort === "price-desc") return b.price - a.price;
    if (filters.sort === "mileage") return a.mileage - b.mileage;
    return b.year - a.year || a.price - b.price;
  });

  return matched;
}

/** Format price for display, e.g. 22.900 € */
export function formatPrice(price: number): string {
  return (
    new Intl.NumberFormat("hr-HR", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(price)
  );
}

/** Format mileage with thousand separators, e.g. 42.000 km */
export function formatMileage(km: number): string {
  return `${new Intl.NumberFormat("hr-HR").format(km)} km`;
}
