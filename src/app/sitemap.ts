import type { MetadataRoute } from "next";
import { locationPath, locations } from "@/data/locations";
import { areaPath, areas, imagesFor, servicePath, services } from "@/data/services";
import { abs } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: abs("/"), lastModified, changeFrequency: "weekly", priority: 1 },
    ...services.map((s) => ({
      url: abs(servicePath(s)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      images: imagesFor(s.id).map((i) => abs(i.src)),
    })),
    ...areas.map((a) => ({ url: abs(areaPath(a)), lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...locations.map((l) => ({
      url: abs(locationPath(l)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...["/services/", "/packages/", "/portfolio/", "/locations/"].map((p) => ({
      url: abs(p),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...["/about/", "/faq/", "/contact/"].map((p) => ({
      url: abs(p),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
