import type { Metadata } from "next";
import HeroStage from "@/components/HeroStage";
import StockGrid from "@/components/StockGrid";
import { getAllCars } from "@/lib/cars";

export const metadata: Metadata = {
  title: "Početna",
  description:
    "Kupite rabljeni automobil u Zagrebu. Ponuda s cijenama u eurima, bez najma.",
};

export default function HomePage() {
  const cars = getAllCars();
  const heroCar = cars.find((car) => car.id === "2") ?? cars[0];
  if (!heroCar) return null;

  return (
    <>
      <HeroStage car={heroCar} />
      <StockGrid cars={cars} />
    </>
  );
}
