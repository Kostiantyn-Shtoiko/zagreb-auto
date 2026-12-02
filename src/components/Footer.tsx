import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mx-auto mt-8 flex max-w-[1160px] flex-wrap items-center justify-between gap-3 border-t border-ink/15 px-4 py-4 text-[10px] text-ink/55 sm:px-6">
      <span>
        {site.name} · {site.city}
      </span>
      <span>{site.address}</span>
      <a href={site.phoneHref} className="hover:text-ink">
        {site.phone}
      </a>
      <a href={`mailto:${site.email}`} className="hover:text-ink">
        {site.email}
      </a>
      <span>{site.hours}</span>
    </footer>
  );
}
