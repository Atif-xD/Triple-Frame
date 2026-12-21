import type { Metadata } from "next";
import { site } from "./site";

/** Per-page metadata with canonical, Open Graph and Twitter tags. */
export function meta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const d = description.length > 158 ? description.slice(0, 155).replace(/\s\S*$/, "") + "…" : description;
  return {
    title: { absolute: title },
    description: d,
    alternates: { canonical: path, languages: { "en-MY": path, "x-default": path } },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_MY",
      title,
      description: d,
      url: path,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Triple Frame photography in Kuala Lumpur" }],
    },
    twitter: { card: "summary_large_image", title, description: d, images: ["/og.jpg"] },
  };
}
