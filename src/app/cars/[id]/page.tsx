import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CarGallery from "@/components/CarGallery";
import CarSpecGrid from "@/components/CarSpecGrid";
import { formatMileage, formatPrice, getCarById } from "@/lib/cars";
import { buildGallerySlides } from "@/lib/gallery";
import { bodyLabel, fuelLabel } from "@/lib/labels";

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

  const vehicleName = `${car.brand} ${car.model}`;
  const slides = buildGallerySlides(car);

  return (
    <article className="pb-12 pt-8">
      <Link
        href="/cars"
        className="text-[11px] font-semibold tracking-[0.14em] text-mist uppercase transition hover:text-ink"
      >
        ← Natrag na ponudu
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <CarGallery slides={slides} vehicleName={vehicleName} />
        </div>

        <CarSummaryAside car={car} />
      </div>

      <section className="mt-10 rounded-[22px] border border-ink/10 bg-gradient-to-br from-paper via-sand/40 to-paper p-6 sm:p-8">
        <p className="text-[10px] font-bold tracking-[0.16em] text-mist uppercase">
          📝 Opis vozila
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink/85 sm:text-lg">
          {car.description}
        </p>
      </section>

      <section className="mt-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-ink">
            Tehnički podaci
          </h2>
          <p className="text-xs text-mist">
            Sve vrijednosti su informativne ·{" "}
            <span className="text-ink/70">testna vožnja prije kupnje</span>
          </p>
        </div>
        <CarSpecGrid car={car} />
      </section>
    </article>
  );
}

function CarSummaryAside({
  car,
}: {
  car: NonNullable<ReturnType<typeof getCarById>>;
}) {
  return (
    <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
      <p className="text-[10px] font-bold tracking-[0.16em] text-mist uppercase">
        Na prodaju · {car.brand}
      </p>
      <h1 className="mt-2 font-serif text-4xl font-medium tracking-[-0.06em] sm:text-5xl">
        {car.model}
      </h1>

      <ul className="mt-5 flex flex-wrap gap-2">
        <li className="rounded-full bg-sand px-3 py-1.5 text-xs font-medium text-ink">
          📅 {car.year}
        </li>
        <li className="rounded-full bg-sand px-3 py-1.5 text-xs font-medium text-ink">
          🛣️ {formatMileage(car.mileage)}
        </li>
        <li className="rounded-full bg-sand px-3 py-1.5 text-xs font-medium text-ink">
          ⛽ {fuelLabel[car.fuelType]}
        </li>
        <li className="rounded-full bg-lime/90 px-3 py-1.5 text-xs font-bold text-lime-ink">
          🚗 {bodyLabel[car.bodyType]}
        </li>
      </ul>

      <div className="mt-6 rounded-2xl bg-forest p-5 text-[#f4f0e5] shadow-[0_18px_40px_rgba(37,55,46,0.22)]">
        <p className="text-[10px] font-bold tracking-[0.16em] text-[#c8d9bc] uppercase">
          💶 Cijena kupnje
        </p>
        <p className="mt-1 font-serif text-4xl font-bold text-lime">
          {formatPrice(car.price)}
        </p>
        <p className="mt-2 text-sm text-[#dce8d4]">
          Dogovorite razgled i kupnju — najam ne nudimo.
        </p>
      </div>

      <p className="mt-5 line-clamp-4 text-sm leading-relaxed text-ink/75">
        {car.description}
      </p>

      <Link
        href="/contact"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-4 py-3.5 text-xs font-bold text-[#f4f0e5] transition duration-200 hover:-translate-y-0.5 hover:bg-lime hover:text-lime-ink active:scale-[0.98] sm:w-auto"
      >
        Dogovorite kupnju <span aria-hidden="true">↗</span>
      </Link>
    </div>
  );
}