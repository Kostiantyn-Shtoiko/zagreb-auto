import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description: `Dogovorite razgled u salonu ${site.name}, ${site.address}.`,
};

const mapPad = 0.008;
const bbox = [
  site.lng - mapPad,
  site.lat - mapPad * 0.7,
  site.lng + mapPad,
  site.lat + mapPad * 0.7,
].join(",");

const mapEmbedSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${site.lat}%2C${site.lng}`;
const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address)}`;
const mapHref = `https://www.openstreetmap.org/?mlat=${site.lat}&mlon=${site.lng}#map=16/${site.lat}/${site.lng}`;

export default function ContactPage() {
  return (
    <article className="py-10">
      <p className="text-[10px] font-bold tracking-[0.16em] text-mist uppercase">
        Kontakt
      </p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium tracking-[-0.06em] sm:text-6xl">
        Dogovorite razgled prije kupnje.
      </h1>
      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/70">
        Javite se telefonom ili e-poštom ako želite vidjeti automobil i
        dogovoriti kupnju. Ovdje nema obrasca: poruka ne odlazi sama od sebe.
      </p>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
        <dl className="space-y-5 text-sm lg:col-span-5">
          <div>
            <dt className="text-[10px] tracking-[0.14em] text-mist uppercase">
              Adresa
            </dt>
            <dd className="mt-1 font-serif text-xl font-semibold tracking-tight">
              {site.address}
            </dd>
            <dd className="mt-1 text-xs text-mist">
              {site.district} · zapadni Zagreb
            </dd>
          </div>
          <div>
            <dt className="text-[10px] tracking-[0.14em] text-mist uppercase">
              Telefon
            </dt>
            <dd className="mt-1">
              <a href={site.phoneHref} className="underline decoration-lime">
                {site.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-[10px] tracking-[0.14em] text-mist uppercase">
              E-pošta
            </dt>
            <dd className="mt-1">
              <a
                href={`mailto:${site.email}`}
                className="underline decoration-lime"
              >
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-[10px] tracking-[0.14em] text-mist uppercase">
              Radno vrijeme
            </dt>
            <dd className="mt-1">{site.hours}</dd>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-3 text-xs font-bold text-[#f4f0e5] transition duration-200 hover:-translate-y-0.5 hover:bg-lime hover:text-lime-ink active:scale-[0.98]"
            >
              Ruta do salona <span aria-hidden="true">↗</span>
            </a>
            <a
              href={mapHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-ink/15 px-4 py-3 text-xs font-bold text-ink transition duration-200 hover:-translate-y-0.5 hover:border-forest"
            >
              Otvori veću kartu
            </a>
          </div>
        </dl>

        <div className="overflow-hidden rounded-[22px] border border-ink/10 bg-sand shadow-[0_16px_34px_rgba(34,42,33,0.08)] lg:col-span-7">
          <iframe
            title={`Karta salona, ${site.address}`}
            src={mapEmbedSrc}
            className="h-[320px] w-full sm:h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </article>
  );
}
