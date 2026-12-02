import type { Car } from "@/types/car";

const paints: Record<string, [string, string, string]> = {
  White: ["#c5c8c2", "#f3f4f0", "#9aa099"],
  Black: ["#2c312f", "#8a908c", "#1c1f1d"],
  Grey: ["#6e7571", "#c5cac6", "#555c58"],
  Blue: ["#2c4c6e", "#9aafc4", "#243e5c"],
  Silver: ["#8d9390", "#e4e6e3", "#6e7572"],
  Red: ["#7a3030", "#d08a82", "#5c2424"],
  Green: ["#3e5646", "#9aaf9c", "#2c4034"],
};

/**
 * Local stand-in for a photo. Swap this for a file in /public when a real
 * picture exists: if car.images contains a path starting with "/", it is used.
 */
export default function CarArt({
  car,
  large = false,
}: {
  car: Car;
  large?: boolean;
}) {
  const [a, b, c] = paints[car.color] ?? paints.Grey;
  const box = large
    ? "right-[5%] bottom-[13%] h-[45%] w-[78%]"
    : "right-[7%] bottom-[11%] h-[54%] w-[82%]";

  return (
    <div
      className={`pointer-events-none absolute z-[1] ${box}`}
      style={{ ["--paint-1" as string]: a, ["--paint-2" as string]: b, ["--paint-3" as string]: c }}
      aria-hidden="true"
    >
      <div className="car-body" />
      <div className="car-glass" />
      <i className="car-wheel left-[17%]" />
      <i className="car-wheel right-[13%]" />
    </div>
  );
}
