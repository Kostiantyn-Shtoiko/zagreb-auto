// Data access layer for cars.
// Today it reads from a local JSON file.
// Later you can swap the body of these functions to call a real database
// without changing any page or component that imports them.

import carsData from "@/data/cars.json";
import type { Car } from "@/types/car";

// Cast once — JSON has no TypeScript types by itself
const cars = carsData as Car[];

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
