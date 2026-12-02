import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "O nama",
  description: `${site.name} — salon automobila u Zagrebu.`,
};

export default function AboutPage() {
  return (
    <article className="max-w-2xl py-10">
      <p className="text-[10px] font-bold tracking-[0.16em] text-mist uppercase">
        O nama
      </p>
      <h1 className="mt-3 font-serif text-4xl font-medium tracking-[-0.06em] sm:text-6xl">
        Prodajemo automobile. Ne iznajmljujemo.
      </h1>
      <p className="mt-6 text-sm leading-relaxed text-ink/70">
        {site.name} je salon za kupnju rabljenih automobila u Zagrebu. Svaki
        oglas ima cijenu u eurima, a vozilo nakon kupnje prelazi u vaše
        vlasništvo. Razgled i probnu vožnju dogovarate prije odluke.
      </p>
    </article>
  );
}
