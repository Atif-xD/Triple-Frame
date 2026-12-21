import { InstagramIcon, WhatsAppIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHead, Steps } from "@/components/Sections";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { meta } from "@/lib/meta";
import { crumbsLd, pageLd } from "@/lib/schema";
import { site, wa } from "@/lib/site";

const title = "Contact Triple Frame | Book a Photographer in KL";
const description =
  "Book a photographer or videographer in Kuala Lumpur and Petaling Jaya. Message Triple Frame on WhatsApp at +60 18-210 7425 with your date, venue and event type.";
export const metadata = meta({ title, description, path: "/contact/" });

export default function Contact() {
  return (
    <>
      <JsonLd
        graph={[
          { ...pageLd("/contact/", title, description), "@type": "ContactPage" },
          crumbsLd([
            ["Home", "/"],
            ["Contact", "/contact/"],
          ]),
        ]}
      />
      <PageHero
        crumbs={[
          ["Home", "/"],
          ["Contact", "/contact/"],
        ]}
        title="Book a photographer in KL"
        lede="WhatsApp is the fastest way to reach Triple Frame. Send your date, venue and event type and you’ll get availability and a rate."
      >
        <WhatsAppLink className="btn btn-light">Message on WhatsApp</WhatsAppLink>
      </PageHero>

      <section className="section">
        <div className="wrap grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule md:grid-cols-3">
          <a href={wa()} target="_blank" rel="noopener" data-wa="contact" className="bg-paper p-7 transition-colors hover:bg-fog md:p-10">
            <WhatsAppIcon className="size-6" />
            <h2 className="eyebrow mt-8 text-mute">WhatsApp</h2>
            <p className="mt-2 text-2xl font-bold tracking-[-0.03em]">{site.phone}</p>
          </a>
          <a href={site.instagram} target="_blank" rel="me noopener" className="bg-paper p-7 transition-colors hover:bg-fog md:p-10">
            <InstagramIcon className="size-6" />
            <h2 className="eyebrow mt-8 text-mute">Instagram</h2>
            <p className="mt-2 text-2xl font-bold tracking-[-0.03em]">{site.instagramHandle}</p>
          </a>
          <div className="bg-paper p-7 md:p-10">
            <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.800 12 21 12 21Z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            <h2 className="eyebrow mt-8 text-mute">Service area</h2>
            <p className="mt-2 text-2xl font-bold tracking-[-0.03em]">Kuala Lumpur &amp; Petaling Jaya</p>
          </div>
        </div>
      </section>

      <section className="section bg-fog">
        <div className="wrap">
          <SectionHead eyebrow="What to send" title="Date. Venue. Event." />
          <div className="mt-12">
            <Steps />
          </div>
        </div>
      </section>
    </>
  );
}
