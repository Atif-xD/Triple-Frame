import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { AreaLinks, Cta, SectionHead, Steps } from "@/components/Sections";
import { meta } from "@/lib/meta";
import { crumbsLd, pageLd } from "@/lib/schema";

const title = "About Triple Frame | KL Photographer & Videographer";
const description =
  "Triple Frame is a freelance photographer and videographer based in Kuala Lumpur, built around corporate events and flexible enough for weddings, birthdays, property, cars, food, concerts and sports.";
export const metadata = meta({ title, description, path: "/about/" });

const reasons = [
  [
    "Built for events",
    "Corporate events are the focus, with the flexibility to cover weddings, birthdays, property, cars, food, concerts and sports.",
  ],
  ["Your choice of speed", "Get photos instantly on the day, or edited and retouched within 24 hours."],
  ["Local to KL & PJ", "One WhatsApp message to book anywhere in Kuala Lumpur and Petaling Jaya."],
];

export default function About() {
  return (
    <>
      <JsonLd
        graph={[
          { ...pageLd("/about/", title, description), "@type": "AboutPage" },
          crumbsLd([
            ["Home", "/"],
            ["About", "/about/"],
          ]),
        ]}
      />
      <PageHero
        crumbs={[
          ["Home", "/"],
          ["About", "/about/"],
        ]}
        title="About Triple Frame"
        lede="A freelance photographer and videographer in Kuala Lumpur, working across KL and Petaling Jaya."
      />

      <section className="section">
        <div className="wrap grid items-start gap-12 md:grid-cols-[1fr_2fr]">
          <Image src="/mark-black.png" alt="Triple Frame logo" width={232} height={160} className="h-24 w-auto" />
          <div>
            <p className="lede">
              Triple Frame photographs and films the things people in KL actually need covered: the conference, the
              launch, the wedding dinner, the new menu, the listing, the match. Booking is one WhatsApp message, and the
              photos arrive either on the day or edited within 24 hours.
            </p>
            <ul className="mt-14 border-t border-ink">
              {reasons.map(([t, d]) => (
                <li key={t} className="grid gap-2 border-b border-rule py-6 sm:grid-cols-[220px_1fr] sm:gap-8">
                  <h2 className="text-xl font-bold tracking-[-0.02em]">{t}</h2>
                  <p className="text-[15px] leading-relaxed text-neutral-600">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-fog">
        <div className="wrap">
          <SectionHead eyebrow="How it works" title="Booked in one message" />
          <div className="mt-12">
            <Steps />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Areas we cover" title="Local to KL & PJ" />
          <div className="mt-12">
            <AreaLinks />
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
