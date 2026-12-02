import type { Car } from "@/types/car";

export type GallerySlide = {
  src: string;
  alt: string;
  objectPosition?: string;
  caption: string;
};

/** One photo → three framed views; several photos → one slide each. */
export function buildGallerySlides(car: Car): GallerySlide[] {
  const baseAlt = `${car.brand} ${car.model} na prodaju`;

  if (car.images.length > 1) {
    return car.images.map((src, index) => ({
      src,
      alt: `${baseAlt} — fotografija ${index + 1}`,
      caption:
        index === 0
          ? "Glavna fotografija"
          : `Fotografija ${index + 1}`,
    }));
  }

  const src = car.images[0];
  if (!src) return [];
  return [
    {
      src,
      alt: baseAlt,
      objectPosition: "50% 45%",
      caption: "Eksterijer",
    },
    {
      src,
      alt: `${baseAlt} — detalj`,
      objectPosition: "68% 40%",
      caption: "Detalj",
    },
    {
      src,
      alt: `${baseAlt} — profil`,
      objectPosition: "32% 50%",
      caption: "Profil",
    },
  ];
}