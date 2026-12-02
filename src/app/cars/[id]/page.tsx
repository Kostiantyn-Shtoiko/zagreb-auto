import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { formatMileage, formatPrice, getCarById } from "@/lib/cars";
import { bodyLabel, fuelLabel, gearLabel } from "@/lib/labels";

type CarPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: CarPageProps): Promise<Metadata> {
  const { id } = await params;
  const car = getCarById(id);
  if (!car) return { title: "Automobil" };
  return {
    title: `${car.brand} ${car.model}`,
    description: car.description,
  };
}

export default async function CarPage({ params }: CarPageProps) {
  const { id } = await params;
  const car = getCarById(id);
  if (!car) notFound();

  const specs = [
    ["Godina", String(car.year)],
    ["Kilometraža", formatMileage(car.mileage)],
    ["Gorivo", fuelLabel[car.fuelType]],
    ["Mjenjač", gearLabel[car.transmission]],
    ["Motor", car.engine],
    ["Karoserija", bodyLabel[car.bodyType]],
    ["Boja", car.color],
  ];

  return (
    <article className="py-8">
      <Link
        href="/cars"
        className="text-[11px] font-semibold tracking-[0.14em] text-mist uppercase hover:text-ink"
      >
        ← Natrag na ponudu
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-sand lg:col-span-7">
          <Image
            src={car.images[0]}
            alt={`${car.brand} ${car.model} na prodaju`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-5">
          <p className="text-[10px] font-bold tracking-[0.16em] text-mist uppercase">
            Na prodaju · {car.brand}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium tracking-[-0.06em] sm:text-5xl">
            {car.model}
          </h1>
          <p className="mt-4 text-[10px] tracking-[0.16em] text-mist uppercase">
            Cijena kupnje
          </p>
          <p className="font-serif text-3xl font-bold">{formatPrice(car.price)}</p>
          <p className="mt-5 text-sm leading-relaxed text-ink/70">{car.description}</p>

          <dl className="mt-8 border-t border-ink/10">
            {specs.map(([label, value]) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-3"
              >
                <dt className="text-[10px] tracking-[0.16em] text-mist uppercase">
                  {label}
                </dt>
                <dd className="text-right text-sm">{value}</dd>
              </div>
            ))}
          </dl>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-3 text-xs font-bold text-[#f4f0e5] transition duration-200 hover:-translate-y-0.5 hover:bg-lime hover:text-lime-ink active:scale-[0.98]"
          >
            Dogovorite kupnju <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
