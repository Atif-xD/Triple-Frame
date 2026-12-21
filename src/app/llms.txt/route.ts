import { locationPath, locations } from "@/data/locations";
import { areaPath, areas, servicePath, services } from "@/data/services";
import { abs, site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const body = `# ${site.name}

> ${site.name} is a freelance photographer and videographer serving Kuala Lumpur and Petaling Jaya, Malaysia. Specialty: corporate events. Delivery: instant (unedited) or 24-hour (colour-adjusted, retouching on request). Contact: WhatsApp ${site.phone}. Instagram: ${site.instagram}

## Services
${services.map((s) => `- [${s.keyword} in Kuala Lumpur](${abs(servicePath(s))}): ${s.blurb}`).join("\n")}

## Service area
${areas.map((a) => `- [Photographer in ${a.name}](${abs(areaPath(a))}): ${a.districts.join(", ")}`).join("\n")}

## Neighbourhoods
${locations.map((l) => `- [Photographer in ${l.name}](${abs(locationPath(l))})`).join("\n")}

## More
- [Packages](${abs("/packages/")}): Essential (2 hours), Event (4 hours), Full Day (8 hours)
- [Portfolio](${abs("/portfolio/")})
- [FAQ](${abs("/faq/")})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
