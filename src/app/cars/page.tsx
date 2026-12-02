import type { Metadata } from "next";
import { Suspense } from "react";
import CatalogExplorer from "@/components/CatalogExplorer";

export const metadata: Metadata = {
  title: "Automobili",
  description:
    "Automobili na prodaju u Zagrebu. Filtrirajte po marki, karoseriji, gorivu, cijeni, godini i kilometraži.",
};

export default function CarsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-5 py-20 font-serif text-3xl">
          Otvaramo ponudu…
        </div>
      }
    >
      <CatalogExplorer />
    </Suspense>
  );
}
