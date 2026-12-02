import { formatMileage, formatPrice } from "@/lib/cars";
import { bodyLabel, colorLabel, fuelLabel, gearLabel } from "@/lib/labels";
import type { Car } from "@/types/car";

type SpecItem = {
  icon: string;
  label: string;
  value: string;
  highlight?: boolean;
};

function specItems(car: Car): SpecItem[] {
  return [
    { icon: "📅", label: "Godina", value: String(car.year) },
    { icon: "🛣️", label: "Kilometraža", value: formatMileage(car.mileage) },
    { icon: "⛽", label: "Gorivo", value: fuelLabel[car.fuelType] },
    { icon: "⚙️", label: "Mjenjač", value: gearLabel[car.transmission] },
    { icon: "🔧", label: "Motor", value: car.engine },
    { icon: "🚗", label: "Karoserija", value: bodyLabel[car.bodyType] },
    { icon: "🎨", label: "Boja", value: colorLabel[car.color] ?? car.color },
    {
      icon: "💶",
      label: "Cijena kupnje",
      value: formatPrice(car.price),
      highlight: true,
    },
  ];
}

export default function CarSpecGrid({ car }: { car: Car }) {
  const items = specItems(car);

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.label}
          className={`car-spec-card flex gap-3 rounded-2xl border p-4 transition duration-200 hover:-translate-y-0.5 ${
            item.highlight
              ? "border-forest/25 bg-forest text-[#f4f0e5] shadow-[0_14px_32px_rgba(37,55,46,0.2)] sm:col-span-2"
              : "border-ink/10 bg-paper hover:border-forest/20 hover:shadow-[0_10px_24px_rgba(34,42,33,0.08)]"
          }`}
        >
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg ${
              item.highlight ? "bg-lime text-lime-ink" : "bg-sand"
            }`}
            aria-hidden
          >
            {item.icon}
          </span>
          <div className="min-w-0">
            <p
              className={`text-[10px] font-bold tracking-[0.14em] uppercase ${
                item.highlight ? "text-[#d5e5c8]" : "text-mist"
              }`}
            >
              {item.label}
            </p>
            <p
              className={`mt-0.5 font-serif text-lg font-semibold tracking-tight ${
                item.highlight ? "text-lime" : "text-ink"
              }`}
            >
              {item.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}