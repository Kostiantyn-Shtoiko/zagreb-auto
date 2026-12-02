import { getBrands } from "@/lib/cars";

const fieldClass =
  "w-full border-0 bg-transparent px-0 py-2 text-base text-ink outline-none placeholder:text-mist/80";

/**
 * Search bar under the hero.
 * GET form sends brand, maxPrice, and year to /cars.
 */
export default function HeroSearch() {
  const brands = getBrands();

  return (
    <form
      action="/cars"
      method="get"
      className="grid bg-sand sm:grid-cols-2 lg:grid-cols-4"
    >
      <label className="flex flex-col gap-1 border-b border-ink/10 px-5 py-5 text-left lg:border-r lg:border-b-0">
        <span className="text-[10px] tracking-[0.22em] text-mist uppercase">
          Brand
        </span>
        <select name="brand" defaultValue="" className={fieldClass}>
          <option value="">All brands</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1 border-b border-ink/10 px-5 py-5 text-left lg:border-r lg:border-b-0">
        <span className="text-[10px] tracking-[0.22em] text-mist uppercase">
          Max price, EUR
        </span>
        <input
          type="number"
          name="maxPrice"
          min={0}
          step={500}
          placeholder="25 000"
          className={fieldClass}
        />
      </label>

      <label className="flex flex-col gap-1 border-b border-ink/10 px-5 py-5 text-left sm:border-b-0 lg:border-r">
        <span className="text-[10px] tracking-[0.22em] text-mist uppercase">
          Year from
        </span>
        <input
          type="number"
          name="year"
          min={2000}
          max={2026}
          placeholder="2020"
          className={fieldClass}
        />
      </label>

      <button
        type="submit"
        className="bg-ink px-5 py-5 text-[11px] tracking-[0.24em] text-paper uppercase transition duration-200 hover:-translate-y-0.5 hover:bg-brass hover:text-ink active:translate-y-0 active:scale-[0.98]"
      >
        Search the floor
      </button>
    </form>
  );
}
