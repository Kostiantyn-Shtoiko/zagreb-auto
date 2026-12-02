import Link from "next/link";
import type { Metadata } from "next";
import CarCard from "@/components/CarCard";
import HeroSearch from "@/components/HeroSearch";
import { getFeaturedCars } from "@/lib/cars";

export const metadata: Metadata = {
  title: "Home",
  description:
    "ZagrebAuto — find your next new or used car in Zagreb. Search by brand, price, and year.",
};

// Reasons shown in the "Why choose us" section
const reasons = [
  {
    title: "Verified history",
    text: "Every car is checked for accidents, ownership, and service records before listing.",
  },
  {
    title: "Fair pricing",
    text: "Transparent EUR prices with no hidden fees. What you see is what you pay.",
  },
  {
    title: "Local experts",
    text: "Zagreb-based team ready to help with financing, registration, and test drives.",
  },
];

/**
 * Home page: hero + search, featured cars, why choose us, contact CTA.
 */
export default function HomePage() {
  const featured = getFeaturedCars(3);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-800 px-4 py-16 text-center text-white sm:py-24">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Find your next car in Zagreb
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">
            New and used vehicles with clear history, honest prices, and
            friendly local support.
          </p>

          <div className="mt-8">
            <HeroSearch />
          </div>
        </div>
      </section>

      {/* Featured cars */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Featured cars</h2>
            <p className="mt-1 text-slate-600">
              A few highlights from our current stock.
            </p>
          </div>
          <Link
            href="/cars"
            className="hidden text-sm font-semibold text-blue-700 hover:text-blue-800 sm:inline"
          >
            View all →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        <div className="mt-6 text-center sm:hidden">
          <Link
            href="/cars"
            className="text-sm font-semibold text-blue-700 hover:text-blue-800"
          >
            View all cars →
          </Link>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-slate-50 px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-bold text-slate-900">
            Why choose us
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-center text-slate-600">
            We make buying a car in Zagreb simple and trustworthy.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {reasons.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-slate-200 bg-white p-6"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-4 py-14">
        <div className="mx-auto max-w-3xl rounded-xl bg-blue-700 px-6 py-10 text-center text-white sm:px-10">
          <h2 className="text-2xl font-bold">Ready to visit us?</h2>
          <p className="mt-2 text-blue-100">
            Book a test drive or ask our team anything — we reply the same day.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded bg-white px-6 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
