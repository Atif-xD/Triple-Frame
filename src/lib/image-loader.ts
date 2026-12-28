// Maps next/image requests to the pre-sized WebP files made by scripts/variants.mjs.
const widths = [480, 828, 1200];

export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (!src.startsWith("/img/")) return src;
  const w = widths.find((x) => x >= width);
  return w ? src.replace(/\.webp$/, `-${w}.webp`) : src;
}
