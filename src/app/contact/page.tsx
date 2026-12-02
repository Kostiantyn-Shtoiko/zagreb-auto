import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description: `Dogovorite razgled u salonu ${site.name}.`,
};

export default function ContactPage() {
  return (
    <article className="max-w-2xl py-10">
      <p className="text-[10px] font-bold tracking-[0.16em] text-mist uppercase">
        Kontakt
      </p>
      <h1 className="mt-3 font-serif text-4xl font-medium tracking-[-0.06em] sm:text-6xl">
        Dogovorite razgled prije kupnje.
      </h1>
      <p className="mt-6 text-sm leading-relaxed text-ink/70">
        Javite se telefonom ili e-poštom ako želite vidjeti automobil i
        dogovoriti kupnju. Ovdje nema obrasca: poruka ne odlazi sama od sebe.
      </p>
      <dl className="mt-8 space-y-3 text-sm">
        <div>
          <dt className="text-[10px] tracking-[0.14em] text-mist uppercase">Adresa</dt>
          <dd className="mt-1">{site.address}</dd>
        </div>
        <div>
          <dt className="text-[10px] tracking-[0.14em] text-mist uppercase">Telefon</dt>
          <dd className="mt-1">
            <a href={site.phoneHref} className="underline decoration-lime">
              {site.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-[10px] tracking-[0.14em] text-mist uppercase">E-pošta</dt>
          <dd className="mt-1">
            <a href={`mailto:${site.email}`} className="underline decoration-lime">
              {site.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-[10px] tracking-[0.14em] text-mist uppercase">Radno vrijeme</dt>
          <dd className="mt-1">{site.hours}</dd>
        </div>
      </dl>
    </article>
  );
}
