import { getBrands } from "@/lib/cars";

/**
 * Hero search form.
 * Uses a plain GET form so results go to /cars?brand=...&maxPrice=...&year=...
 * The catalog page (next step) will read these query params.
 */
export default function HeroSearch() {
  const brands = getBrands();

  return (
    <form
      action="/cars"
      method="get"
      className="mx-auto grid w-full max-w-3xl gap-3 rounded-lg bg-white p-4 shadow-lg sm:grid-cols-4"
    >
      {/* Brand dropdown */}
      <label className="flex flex-col gap-1 text-left text-xs font-medium text-slate-600">
        Brand
        <select
          name="brand"
          defaultValue=""
          className="rounded border border-slate-300 px-3 py-2 text-sm text-slate-900"
        >
          <option value="">All brands</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </label>

      {/* Max price */}
      <label className="flex flex-col gap-1 text-left text-xs font-medium text-slate-600">
        Max price (€)
        <input
          type="number"
          name="maxPrice"
          min={0}
          step={500}
          placeholder="e.g. 25000"
          className="rounded border border-slate-300 px-3 py-2 text-sm text-slate-900"
        />
      </label>

      {/* Year from */}
      <label className="flex flex-col gap-1 text-left text-xs font-medium text-slate-600">
        Year from
        <input
          type="number"
          name="year"
          min={2000}
          max={2026}
          placeholder="e.g. 2020"
          className="rounded border border-slate-300 px-3 py-2 text-sm text-slate-900"
        />
      </label>

      <div className="flex items-end">
        <button
          type="submit"
          className="w-full rounded bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
        >
          Search cars
        </button>
      </div>
    </form>
  );
}
