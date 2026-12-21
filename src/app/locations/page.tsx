import Link from "next/link";
import { Arrow } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Cta } from "@/components/Sections";
import { locationPath, locationsIn } from "@/data/locations";
import { areaPath, areas } from "@/data/services";
import { meta } from "@/lib/meta";
import { crumbsLd, pageLd } from "@/lib/schema";

const title = "Areas We Cover in KL & Petaling Jaya | Triple Frame";
const description =
  "Triple Frame photographs across Kuala Lumpur and Petaling Jaya: Mont Kiara, Bangsar, KLCC, Bukit Bintang, Cheras, TTDI, SS2, Damansara, Bandar Utama, Tropicana and more.";
export const metadata = meta({ title, description, path: "/locations/" });

export default function Locations() {
  return (
    <>
      <JsonLd
        graph={[
          pageLd("/locations/", title, description),
          crumbsLd([
            ["Home", "/"],
            ["Locations", "/locations/"],
          ]),
        ]}
      />
      <PageHero
        crumbs={[
          ["Home", "/"],
          ["Locations", "/locations/"],
        ]}
        title="Areas we cover"
        lede="A photographer and videographer for every neighbourhood in Kuala Lumpur and Petaling Jaya. Pick yours."
      />
      <section className="section">
        <div className="wrap space-y-20">
          {areas.map((a) => (
            <div key={a.id} className="grid gap-10 md:grid-cols-[1fr_2fr]">
              <div>
                <h2 className="display text-4xl md:text-5xl">{a.name}</h2>
                <Link href={areaPath(a)} className="link mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                  Photographer in {a.name} <Arrow />
                </Link>
              </div>
              <ul className="grid border-t border-ink sm:grid-cols-2 sm:gap-x-8">
                {locationsIn(a.id).map((l) => (
                  <li key={l.slug} className="border-b border-rule">
                    <Link href={locationPath(l)} className="link flex items-center justify-between gap-4 py-5">
                      <span className="text-lg font-semibold tracking-[-0.02em] md:text-xl">{l.name}</span>
                      <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
