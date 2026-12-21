import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Cta, Delivery, FaqList, Gallery, PackageCards, SectionHead, ServiceDeck } from "@/components/Sections";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { areas, coverFor, generalFaqs, imagesFor, servicePath, services } from "@/data/services";
import { meta } from "@/lib/meta";
import { crumbsLd, faqLd, pageLd, serviceLd } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...services, ...areas].map((x) => ({ slug: x.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (s) {
    return meta({
      title: `${s.keyword} in Kuala Lumpur (KL) | Triple Frame`,
      description: s.answer,
      path: `/${slug}/`,
    });
  }
  const a = areas.find((x) => x.slug === slug);
  if (a) {
    return meta({ title: `Photographer in ${a.name} | Triple Frame`, description: a.answer, path: `/${slug}/` });
  }
  return {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const service = services.find((x) => x.slug === slug);
  if (service) return <ServicePage id={service.id} />;
  const area = areas.find((x) => x.slug === slug);
  if (area) return <AreaPage id={area.id} />;
  notFound();
}

function ServicePage({ id }: { id: string }) {
  const s = services.find((x) => x.id === id)!;
  const path = servicePath(s);
  const h1 = `${s.keyword} in Kuala Lumpur`;
  const faqs = [...s.faqs, ...generalFaqs.slice(0, 3)];
  const gallery = imagesFor(s.id);

  return (
    <>
      <JsonLd
        graph={[
          pageLd(path, h1, s.answer),
          serviceLd(path, `${s.keyword} in Kuala Lumpur and Petaling Jaya`, s.keyword, s.answer),
          crumbsLd([
            ["Home", "/"],
            ["Services", "/services/"],
            [s.keyword, path],
          ]),
          faqLd(faqs),
        ]}
      />

      <PageHero
        crumbs={[
          ["Home", "/"],
          ["Services", "/services/"],
          [s.name, path],
        ]}
        title={h1}
        lede={s.answer}
        image={coverFor(s)}
        imageAlt={`${s.keyword} in Kuala Lumpur by Triple Frame`}
      >
        <WhatsAppLink topic={`${s.name.toLowerCase()} photography`} className="btn btn-light">
          Check my date on WhatsApp
        </WhatsAppLink>
        <a href="#gallery" className="btn btn-line">
          View gallery
        </a>
      </PageHero>

      <section className="section">
        <div className="wrap grid gap-12 md:grid-cols-[1fr_2fr]">
          <SectionHead eyebrow={s.name} title="What’s covered" />
          <ul className="border-t border-ink">
            {s.covered.map((c, i) => (
              <li key={c} className="flex items-baseline gap-6 border-b border-rule py-5">
                <span className="eyebrow w-6 text-mute">0{i + 1}</span>
                <span className="text-lg font-semibold tracking-[-0.02em] md:text-xl">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-[clamp(64px,9vw,136px)]" id="gallery">
        <div className="wrap">
          <SectionHead eyebrow="Gallery" title={`${s.name} work`} />
          <div className="mt-12">
            <Gallery images={gallery} alt={`${s.keyword} in Kuala Lumpur – Triple Frame`} />
          </div>
        </div>
      </section>

      <section className="section bg-ink text-white">
        <div className="wrap">
          <SectionHead dark eyebrow="Packages" title={`${s.name} packages`} />
          <div className="mt-12">
            <PackageCards context={`${s.name.toLowerCase()} photography`} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Delivery" title="Instant or 24 hours" />
          <div className="mt-12">
            <Delivery />
          </div>
        </div>
      </section>

      <section className="pb-[clamp(64px,9vw,136px)]">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_2fr]">
          <SectionHead eyebrow="FAQ" title={`${s.name} questions`} />
          <FaqList faqs={faqs} />
        </div>
      </section>

      <section className="pb-[clamp(64px,9vw,136px)]">
        <div className="wrap mb-10">
          <SectionHead eyebrow="More from Triple Frame" title="Other services" />
        </div>
        <ServiceDeck exclude={s.id} />
      </section>

      <Cta topic={`${s.name.toLowerCase()} photography`} />
    </>
  );
}

function AreaPage({ id }: { id: string }) {
  const a = areas.find((x) => x.id === id)!;
  const path = `/${a.slug}/`;
  const h1 = `Photographer in ${a.name}`;
  const faqs = [...a.faqs, ...generalFaqs.slice(0, 3)];
  const cover = imagesFor("corporate")[0];

  return (
    <>
      <JsonLd
        graph={[
          pageLd(path, h1, a.answer),
          serviceLd(path, `Photographer and videographer in ${a.name}`, "Photography", a.answer),
          crumbsLd([
            ["Home", "/"],
            [h1, path],
          ]),
          faqLd(faqs),
        ]}
      />

      <PageHero
        crumbs={[
          ["Home", "/"],
          [a.name, path],
        ]}
        title={h1}
        lede={a.answer}
        image={cover}
        imageAlt={`Event photographer in ${a.name} – Triple Frame`}
      >
        <WhatsAppLink topic={`a shoot in ${a.name}`} className="btn btn-light">
          Check my date on WhatsApp
        </WhatsAppLink>
      </PageHero>

      <section className="section">
        <div className="wrap grid gap-12 md:grid-cols-[1fr_2fr]">
          <SectionHead eyebrow={`Across ${a.short}`} title="Where we shoot" />
          <div>
            <p className="lede">
              Triple Frame shoots anywhere in {a.name}, at offices, hotels, halls, restaurants, homes and outdoor
              locations.
            </p>
            <ul className="mt-10 flex flex-wrap gap-2">
              {a.districts.map((d) => (
                <li key={d} className="rounded-full border border-ink px-4 py-2 text-sm font-medium">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-[clamp(64px,9vw,136px)]">
        <div className="wrap grid gap-12 md:grid-cols-[1fr_2fr]">
          <SectionHead eyebrow="Services" title={`In ${a.name}`} />
          <ul className="border-t border-ink">
            {services.map((s) => (
              <li key={s.id} className="border-b border-rule">
                <Link href={servicePath(s)} className="link flex items-baseline justify-between gap-6 py-5">
                  <span className="text-lg font-semibold tracking-[-0.02em] md:text-xl">
                    {s.keyword} in {a.name}
                  </span>
                  <span className="hidden text-sm text-mute sm:block">{s.blurb}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-ink text-white">
        <div className="wrap">
          <SectionHead dark eyebrow="Packages" title="Pick your coverage" />
          <div className="mt-12">
            <PackageCards context={`a shoot in ${a.name}`} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_2fr]">
          <SectionHead eyebrow="FAQ" title={`${a.short} questions`} />
          <FaqList faqs={faqs} />
        </div>
      </section>

      <Cta topic={`a shoot in ${a.name}`} />
    </>
  );
}
