import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Cta, FaqList } from "@/components/Sections";
import { generalFaqs, services } from "@/data/services";
import { meta } from "@/lib/meta";
import { crumbsLd, faqLd, pageLd } from "@/lib/schema";

const title = "Photography FAQ – Kuala Lumpur | Triple Frame";
const description =
  "Answers about booking a photographer in Kuala Lumpur: delivery times, coverage hours, areas served, video and how to book Triple Frame on WhatsApp.";
export const metadata = meta({ title, description, path: "/faq/" });

export default function FaqPage() {
  const all = [...generalFaqs, ...services.flatMap((s) => s.faqs)];
  return (
    <>
      <JsonLd
        graph={[
          { ...pageLd("/faq/", title, description), "@type": "FAQPage", mainEntity: faqLd(all).mainEntity },
          crumbsLd([
            ["Home", "/"],
            ["FAQ", "/faq/"],
          ]),
        ]}
      />
      <PageHero
        crumbs={[
          ["Home", "/"],
          ["FAQ", "/faq/"],
        ]}
        title="Questions, answered"
        lede="Everything people ask before booking a photographer in Kuala Lumpur or Petaling Jaya."
      />
      <section className="section">
        <div className="wrap grid gap-14 md:grid-cols-[1fr_2fr]">
          <h2 className="display text-4xl">Booking &amp; delivery</h2>
          <FaqList faqs={generalFaqs} />
          {services.map((s) => (
            <div key={s.id} className="contents">
              <h2 className="display text-4xl">{s.name}</h2>
              <FaqList faqs={s.faqs} />
            </div>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
