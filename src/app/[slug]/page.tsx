import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Cta, Delivery, FaqList, Gallery, PackageCards, SectionHead, ServiceDeck } from "@/components/Sections";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { locationPath, locations, locationsIn } from "@/data/locations";
import { areaPath, areas, coverFor, generalFaqs, imagesFor, servicePath, services } from "@/data/services";
import { meta } from "@/lib/meta";
import { crumbsLd, faqLd, pageLd, serviceLd } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...services, ...areas, ...locations].map((x) => ({ slug: x.slug }));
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
  const l = locations.find((x) => x.slug === slug);
  if (l) {
    const city = areas.find((x) => x.id === l.area)!;
    return meta({
      title: `Photographer in ${l.name}, ${city.short} | Triple Frame`,
      description: `${l.name} photographer and videographer. ${l.intro}`,
      path: `/${slug}/`,
    });
  }
  return {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const service = services.find((x) => x.slug === slug);
  if (service) return <ServicePage id={service.id} />;
  const area = areas.find((x) => x.slug === slug);
  if (area) return <AreaPage id={area.id} />;
  const location = locations.find((x) => x.slug === slug);
  if (location) return <LocationPage slug={location.slug} />;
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
              {locationsIn(a.id).map((l) => (
                <li key={l.slug}>
                  <Link href={locationPath(l)} className="btn btn-line-ink btn-sm">
                    {l.name}
                  </Link>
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

function LocationPage({ slug }: { slug: string }) {
  const l = locations.find((x) => x.slug === slug)!;
  const city = areas.find((x) => x.id === l.area)!;
  const path = locationPath(l);
  const h1 = `Photographer in ${l.name}`;
  const description = `${l.name} photographer and videographer. ${l.intro}`;
  const local = l.services.map((id) => services.find((s) => s.id === id)).filter((s) => s !== undefined);
  const faqs = [...l.faqs, ...generalFaqs.slice(0, 3)];
  const nearby = locationsIn(l.area).filter((x) => x.slug !== l.slug);
  const cover = local[0] ? coverFor(local[0]) : imagesFor("corporate")[0];

  return (
    <>
      <JsonLd
        graph={[
          pageLd(path, h1, description),
          {
            ...serviceLd(path, `Photographer and videographer in ${l.name}, ${city.name}`, "Photography", description),
            areaServed: {
              "@type": "Place",
              name: l.name,
              containedInPlace: { "@type": "City", name: city.name },
            },
          },
          crumbsLd([
            ["Home", "/"],
            [`Photographer in ${city.name}`, areaPath(city)],
            [l.name, path],
          ]),
          faqLd(faqs),
        ]}
      />

      <PageHero
        crumbs={[
          ["Home", "/"],
          [city.name, areaPath(city)],
          [l.name, path],
        ]}
        title={h1}
        lede={l.intro}
        image={cover}
        imageAlt={`Photographer in ${l.name}, ${city.name} – Triple Frame`}
      >
        <WhatsAppLink topic={`a shoot in ${l.name}`} className="btn btn-light">
          Check my date on WhatsApp
        </WhatsAppLink>
      </PageHero>

      <section className="section">
        <div className="wrap grid gap-12 md:grid-cols-[1fr_2fr]">
          <SectionHead eyebrow={`${l.name}, ${city.name}`} title="Where we shoot" />
          <div>
            <p className="lede">
              Triple Frame travels to you anywhere in {l.name}. These are the places people most often book a
              photographer for.
            </p>
            <ul className="mt-10 border-t border-ink">
              {l.places.map((p, i) => (
                <li key={p} className="flex items-baseline gap-6 border-b border-rule py-5">
                  <span className="eyebrow w-6 text-mute">0{i + 1}</span>
                  <span className="text-lg font-semibold tracking-[-0.02em] md:text-xl">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-[clamp(64px,9vw,136px)]">
        <div className="wrap grid gap-12 md:grid-cols-[1fr_2fr]">
          <SectionHead eyebrow="Most booked here" title={`${l.name} photography`} />
          <ul className="border-t border-ink">
            {local.map((s) => (
              <li key={s.id} className="border-b border-rule">
                <Link href={servicePath(s)} className="link flex items-baseline justify-between gap-6 py-5">
                  <span className="text-lg font-semibold tracking-[-0.02em] md:text-xl">
                    {s.keyword} in {l.name}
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
            <PackageCards context={`a shoot in ${l.name}`} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_2fr]">
          <SectionHead eyebrow="FAQ" title={`${l.name} questions`} />
          <FaqList faqs={faqs} />
        </div>
      </section>

      <section className="pb-[clamp(64px,9vw,136px)]">
        <div className="wrap">
          <SectionHead eyebrow={`Also in ${city.name}`} title="Nearby areas" />
          <ul className="mt-10 flex flex-wrap gap-2">
            {nearby.map((n) => (
              <li key={n.slug}>
                <Link href={locationPath(n)} className="btn btn-line-ink btn-sm">
                  {n.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta topic={`a shoot in ${l.name}`} />
    </>
  );
}
