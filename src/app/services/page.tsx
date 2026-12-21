import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Cta } from "@/components/Sections";
import { coverFor, servicePath, services } from "@/data/services";
import { meta } from "@/lib/meta";
import { crumbsLd, pageLd } from "@/lib/schema";

const title = "Photography Services in Kuala Lumpur | Triple Frame";
const description =
  "Photography and videography services in Kuala Lumpur and Petaling Jaya: corporate events, weddings, birthdays, real estate, automotive, F&B, concerts and sports.";
export const metadata = meta({ title, description, path: "/services/" });

export default function Services() {
  return (
    <>
      <JsonLd
        graph={[
          pageLd("/services/", title, description),
          crumbsLd([
            ["Home", "/"],
            ["Services", "/services/"],
          ]),
        ]}
      />
      <PageHero
        crumbs={[
          ["Home", "/"],
          ["Services", "/services/"],
        ]}
        title="Photography services in Kuala Lumpur"
        lede="Photo and video for events, brands and spaces across KL and Petaling Jaya. Pick a speciality to see what’s covered."
      />
      <section className="section">
        <div className="wrap grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const img = coverFor(s);
            return (
              <Link key={s.id} href={servicePath(s)} className="zoom block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-coal">
                  <Image
                    src={img.src}
                    alt={`${s.keyword} in Kuala Lumpur by Triple Frame`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    priority={i < 3}
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold tracking-[-0.02em]">{s.keyword} KL</h2>
                    <p className="mt-1 text-sm text-mute">{s.blurb}</p>
                  </div>
                  <span className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-ink">
                    <Arrow />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <Cta />
    </>
  );
}
