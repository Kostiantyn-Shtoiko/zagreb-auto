import type { BodyType, FuelType, Transmission } from "@/types/car";

export const fuelLabel: Record<FuelType, string> = {
  Petrol: "Benzin",
  Diesel: "Dizel",
  Hybrid: "Hibrid",
  Electric: "Električni",
};

export const gearLabel: Record<Transmission, string> = {
  Manual: "Ručni",
  Automatic: "Automatik",
};

export const bodyLabel: Record<BodyType, string> = {
  sedan: "Limuzina",
  suv: "SUV",
  hatchback: "Hatchback",
  wagon: "Karavan",
};

export const colorLabel: Record<string, string> = {
  White: "Bijela",
  Black: "Crna",
  Grey: "Siva",
  Silver: "Srebrna",
  Blue: "Plava",
  Red: "Crvena",
  Green: "Zelena",
};
