import Image from "next/image";
import Link from "next/link";
import type { Car } from "@/types/car";
import { formatMileage, formatPrice } from "@/lib/cars";

type CarCardProps = {
  car: Car;
};

/**
 * Reusable card for one car — used on the home page and (later) the catalog.
 */
export default function CarCard({ car }: CarCardProps) {
  return (
    <Link
      href={`/cars/${car.id}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
    >
      {/* Car image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={car.images[0]}
          alt={`${car.brand} ${car.model}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* Text details */}
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="text-lg font-semibold text-slate-900">
          {car.brand} {car.model}
        </h3>
        <p className="text-sm text-slate-500">
          {car.year} · {formatMileage(car.mileage)} · {car.fuelType}
        </p>
        <p className="mt-auto pt-2 text-xl font-bold text-blue-700">
          {formatPrice(car.price)}
        </p>
      </div>
    </Link>
  );
}
