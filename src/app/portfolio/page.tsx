import Link from "next/link";
import { Arrow } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Cta, Gallery } from "@/components/Sections";
import { imagesFor, servicePath, services } from "@/data/services";
import { meta } from "@/lib/meta";
import { crumbsLd, pageLd } from "@/lib/schema";

const title = "Photography Portfolio – Kuala Lumpur | Triple Frame";
const description =
  "Browse the Triple Frame portfolio: corporate events, weddings, birthdays, real estate, automotive, F&B, concert and sports photography in Kuala Lumpur and Petaling Jaya.";
export const metadata = meta({ title, description, path: "/portfolio/" });

export default function Portfolio() {
  return (
    <>
      <JsonLd
        graph={[
          pageLd("/portfolio/", title, description),
          crumbsLd([
            ["Home", "/"],
            ["Portfolio", "/portfolio/"],
          ]),
        ]}
      />
      <PageHero
        crumbs={[
          ["Home", "/"],
          ["Portfolio", "/portfolio/"],
        ]}
        title="Portfolio"
        lede="A look across everything Triple Frame shoots in Kuala Lumpur and Petaling Jaya."
        chips
      >
        {services.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="chip chip-dark">
            {s.name}
          </a>
        ))}
      </PageHero>

      {services.map((s) => (
        <section key={s.id} id={s.id} className="scroll-mt-20 pt-[clamp(56px,7vw,104px)] last-of-type:pb-[clamp(64px,9vw,136px)]">
          <div className="wrap">
            <div className="mb-8 flex flex-col gap-3 border-t border-ink pt-6 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
              <h2 className="display text-[clamp(2rem,5vw,3.75rem)]">{s.name}</h2>
              <Link href={servicePath(s)} className="link inline-flex shrink-0 items-center gap-2 text-sm font-semibold">
                {s.keyword} KL <Arrow />
              </Link>
            </div>
            <Gallery images={imagesFor(s.id).slice(0, 6)} alt={`${s.keyword} in Kuala Lumpur – Triple Frame`} />
          </div>
        </section>
      ))}

      <Cta />
    </>
  );
}
