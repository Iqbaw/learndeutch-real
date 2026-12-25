import type { CSSProperties } from "react";

/**
 * Pre-optimised photos in /public/photos (AVIF with a WebP fallback, one file per width).
 * Served as static files, so there is no runtime image service and no client JavaScript.
 */
const photos = {
  tram: { widths: [960, 1600, 2200], ratio: [2200, 1464] },
  ubahn: { widths: [960, 1600, 2200], ratio: [2200, 1313] },
  gleis: { widths: [480, 800, 1200], ratio: [1200, 1260] },
  kuliah: { widths: [480, 900], ratio: [900, 727] },
  ausbildung: { widths: [480, 900], ratio: [900, 1053] },
  keseharian: { widths: [480, 900], ratio: [900, 871] },
  jembatan: { widths: [480, 900], ratio: [900, 1012] },
} as const;

export type PhotoName = keyof typeof photos;

export function photoSrcSet(name: PhotoName, format: "avif" | "webp") {
  return photos[name].widths.map((w) => `/photos/${name}-${w}.${format} ${w}w`).join(", ");
}

interface PhotoProps {
  name: PhotoName;
  /** Empty string for decorative photos. */
  alt: string;
  sizes: string;
  className?: string;
  style?: CSSProperties;
}

export function Photo({ name, alt, sizes, className, style }: PhotoProps) {
  const { widths, ratio } = photos[name];
  return (
    <picture>
      <source type="image/avif" srcSet={photoSrcSet(name, "avif")} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element -- already optimised at build time */}
      <img
        src={`/photos/${name}-${widths[1]}.webp`}
        srcSet={photoSrcSet(name, "webp")}
        sizes={sizes}
        alt={alt}
        width={ratio[0]}
        height={ratio[1]}
        loading="lazy"
        decoding="async"
        className={className}
        style={style}
      />
    </picture>
  );
}
