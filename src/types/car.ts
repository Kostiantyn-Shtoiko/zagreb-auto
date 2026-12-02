// Shared Car type — keep this in sync with cars.json
// Later you can reuse the same type when switching to a database

export type FuelType = "Petrol" | "Diesel" | "Hybrid" | "Electric";
export type Transmission = "Manual" | "Automatic";
export type BodyType = "sedan" | "suv" | "hatchback" | "wagon";

export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number; // EUR
  mileage: number; // kilometres
  fuelType: FuelType;
  transmission: Transmission;
  bodyType: BodyType;
  engine: string;
  color: string;
  description: string;
  images: string[];
}
