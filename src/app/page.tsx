import Link from "next/link";
import { Hero, type Slide } from "@/components/Hero";
import { Arrow } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { AreaLinks, Cta, Delivery, FaqList, PackageCards, SectionHead, ServiceDeck, Steps } from "@/components/Sections";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { generalFaqs, imagesFor, services } from "@/data/services";
import { locationPath, locations } from "@/data/locations";
import { heroPoster, heroVideo } from "@/data/media";
import { meta } from "@/lib/meta";
import { faqLd, pageLd } from "@/lib/schema";
import { site } from "@/lib/site";

const title = "Photographer in Kuala Lumpur & PJ | Triple Frame";
export const metadata = meta({ title, description: site.description, path: "/" });

const pick = (id: string, n: number, label: string): Slide | null => {
  const im = imagesFor(id)[n - 1];
  return im ? { src: im.src, alt: `${label} photography in Kuala Lumpur by Triple Frame`, label } : null;
};

export default function Home() {
  const slides = [
    pick("corporate", 2, "Corporate events"),
    pick("concert", 1, "Concerts"),
    pick("automotive", 1, "Automotive"),
    pick("sports", 1, "Sports"),
  ].filter((s): s is Slide => s !== null);
  if (heroVideo) {
    slides.unshift({
      src: heroPoster,
      video: heroVideo,
      alt: "Event photographer at work in a Kuala Lumpur ballroom",
      label: "On the job",
    });
  }

  return (
    <>
      <JsonLd graph={[pageLd("/", title, site.description), faqLd(generalFaqs)]} />

      <Hero slides={slides}>
        <p className="eyebrow text-white/80">Photographer &amp; videographer · Kuala Lumpur &amp; Petaling Jaya</p>
        <h1 className="display mt-5 max-w-6xl text-[clamp(2rem,8.4vw,9rem)]">
          Kuala Lumpur photographer
        </h1>
        <p className="mt-7 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
          Events, weddings, property, cars, food, concerts and sports. Photos on the day, or edited within 24 hours.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <WhatsAppLink className="btn btn-light">Check my date on WhatsApp</WhatsAppLink>
          <Link href="/portfolio/" className="btn btn-line">
            See the work
          </Link>
        </div>
      </Hero>

      <section className="section">
        <div className="wrap grid gap-12 md:grid-cols-[1fr_2fr]">
          <p className="eyebrow text-mute">Triple Frame</p>
          <div>
            <p className="lede">
              Triple Frame is a freelance photographer and videographer covering corporate events and most other
              occasions across Kuala Lumpur and Petaling Jaya. One WhatsApp message books the shoot, and you choose how
              fast the photos reach you.
            </p>
            <dl className="mt-14 grid grid-cols-2 gap-y-10 border-t border-ink pt-8 md:grid-cols-4">
              {[
                ["Where", "KL & Petaling Jaya"],
                ["Fastest", "Instant delivery"],
                ["Edited", "Within 24 hours"],
                ["Format", "Photo & video"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="eyebrow text-mute">{k}</dt>
                  <dd className="mt-2 text-lg font-semibold tracking-[-0.02em]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="pb-[clamp(64px,9vw,136px)]" id="services">
        <div className="wrap mb-10">
          <SectionHead eyebrow={`${services.length} specialities`} title="What we shoot">
            <Link href="/services/" className="btn btn-line-ink btn-sm">
              All services <Arrow />
            </Link>
          </SectionHead>
        </div>
        <ServiceDeck />
      </section>

      <section className="section bg-ink text-white" id="packages">
        <div className="wrap">
          <SectionHead dark eyebrow="Packages" title="Pick your coverage">
            <Link href="/packages/" className="btn btn-line btn-sm">
              Compare packages <Arrow />
            </Link>
          </SectionHead>
          <div className="mt-12">
            <PackageCards />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Delivery" title="Two ways to get your photos" />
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
        <div className="wrap">
          <SectionHead eyebrow="Areas we cover" title="Local to KL & PJ" />
          <div className="mt-12">
            <AreaLinks />
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {locations.map((l) => (
              <li key={l.slug}>
                <Link href={locationPath(l)} className="btn btn-line-ink btn-sm">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-[clamp(64px,9vw,136px)]">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_2fr]">
          <SectionHead eyebrow="FAQ" title="Good to know" />
          <FaqList faqs={generalFaqs} />
        </div>
      </section>

      <Cta />
    </>
  );
}
