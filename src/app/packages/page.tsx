import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Cta, Delivery, FaqList, PackageCards, SectionHead, Steps } from "@/components/Sections";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { addOns, generalFaqs, packages } from "@/data/services";
import { meta } from "@/lib/meta";
import { crumbsLd, faqLd, pageLd } from "@/lib/schema";
import { abs, SITE_URL } from "@/lib/site";

const title = "Photography Packages in Kuala Lumpur | Triple Frame";
const description =
  "Photography packages in Kuala Lumpur and Petaling Jaya: Essential (2 hours), Event (4 hours) and Full Day (8 hours), with instant or 24-hour delivery. Rates on WhatsApp.";
export const metadata = meta({ title, description, path: "/packages/" });

const faqs = [
  {
    q: "Which photography package do I need?",
    a: "Essential (up to 2 hours) suits birthdays, ROM and small shoots. Event (up to 4 hours) suits most corporate events, dinners and receptions. Full Day (up to 8 hours) suits weddings, full-day conferences and tournaments.",
  },
  {
    q: "Can I add video to a package?",
    a: "Yes. A highlight video or short vertical clips for Instagram and TikTok can be added to any package.",
  },
  ...generalFaqs.slice(0, 4),
];

export default function Packages() {
  return (
    <>
      <JsonLd
        graph={[
          pageLd("/packages/", title, description),
          crumbsLd([
            ["Home", "/"],
            ["Packages", "/packages/"],
          ]),
          {
            "@type": "OfferCatalog",
            name: "Triple Frame photography packages",
            url: abs("/packages/"),
            itemListElement: packages.map((p) => ({
              "@type": "Offer",
              name: `${p.name} package – ${p.hours.toLowerCase()}`,
              description: p.bestFor,
              areaServed: ["Kuala Lumpur", "Petaling Jaya"],
              seller: { "@id": `${SITE_URL}/#business` },
            })),
          },
          faqLd(faqs),
        ]}
      />
      <PageHero
        crumbs={[
          ["Home", "/"],
          ["Packages", "/packages/"],
        ]}
        title="Photography packages"
        lede="Three ways to book Triple Frame in Kuala Lumpur and Petaling Jaya. Choose the hours, tell us the date, and the rate comes back on WhatsApp."
      >
        <WhatsAppLink topic="a photography package" className="btn btn-light">
          Get a rate on WhatsApp
        </WhatsAppLink>
      </PageHero>

      <section className="bg-ink pb-[clamp(64px,9vw,136px)] text-white">
        <div className="wrap">
          <PackageCards />
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 md:grid-cols-[1fr_2fr]">
          <SectionHead eyebrow="Add-ons" title="Make it yours" />
          <ul className="border-t border-ink">
            {addOns.map((a) => (
              <li key={a.name} className="grid gap-2 border-b border-rule py-6 sm:grid-cols-[180px_1fr] sm:gap-8">
                <h3 className="text-xl font-bold tracking-[-0.02em]">{a.name}</h3>
                <p className="text-[15px] leading-relaxed text-neutral-600">{a.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-[clamp(64px,9vw,136px)]">
        <div className="wrap">
          <SectionHead eyebrow="Included in every package" title="Instant or 24 hours" />
          <div className="mt-12">
            <Delivery />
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
        <div className="wrap grid gap-10 md:grid-cols-[1fr_2fr]">
          <SectionHead eyebrow="FAQ" title="Package questions" />
          <FaqList faqs={faqs} />
        </div>
      </section>

      <Cta topic="a photography package" />
    </>
  );
}
