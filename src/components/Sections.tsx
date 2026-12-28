import Image from "next/image";
import Link from "next/link";
import {
  areaPath,
  areas,
  coverFor,
  packages,
  servicePath,
  services,
  type Faq,
  type Img,
  type Service,
} from "@/data/services";
import { Arrow } from "./Icons";
import { WhatsAppLink } from "./WhatsAppLink";

export function SectionHead({
  eyebrow,
  title,
  children,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="flex flex-col gap-6 self-start md:flex-row md:items-end md:justify-between">
      <div>
        <p className={`eyebrow ${dark ? "text-white/60" : "text-mute"}`}>{eyebrow}</p>
        <h2 className="display mt-4 text-[clamp(2.25rem,5.6vw,4.5rem)]">{title}</h2>
      </div>
      {children && <div className="shrink-0">{children}</div>}
    </div>
  );
}

export function ServiceCard({ s, priority = false }: { s: Service; priority?: boolean }) {
  const img = coverFor(s);
  return (
    <Link href={servicePath(s)} className="zoom group block w-[78vw] max-w-[400px] sm:w-[360px]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-coal">
        <Image
          src={img.src}
          alt={`${s.keyword} in Kuala Lumpur by Triple Frame`}
          fill
          sizes="(max-width: 640px) 78vw, 400px"
          priority={priority}
          className="object-cover"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold tracking-[-0.02em]">{s.name}</h3>
          <p className="mt-1 text-sm text-mute">{s.blurb}</p>
        </div>
        <span className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-current">
          <Arrow />
        </span>
      </div>
    </Link>
  );
}

export function ServiceDeck({ exclude }: { exclude?: string }) {
  return (
    <div className="deck">
      {services
        .filter((s) => s.id !== exclude)
        .map((s) => (
          <ServiceCard key={s.id} s={s} />
        ))}
    </div>
  );
}

export function PackageCards({ context }: { context?: string }) {
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-rule-dark bg-rule-dark lg:grid-cols-3">
      {packages.map((p, i) => (
        <article key={p.id} className="flex flex-col bg-ink p-7 xl:p-9">
          <p className="eyebrow text-white/60">
            0{i + 1} · {p.hours}
          </p>
          <h3 className="display mt-5 text-4xl xl:text-5xl">{p.name}</h3>
          <p className="mt-4 text-sm leading-relaxed text-white/70">{p.bestFor}</p>
          <ul className="mt-7 flex-1 space-y-3 border-t border-rule-dark pt-7 text-sm">
            {p.includes.map((x) => (
              <li key={x} className="flex gap-3">
                <span aria-hidden="true" className="mt-[9px] h-px w-3 shrink-0 bg-white/60" />
                {x}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-white/60">{p.price ? `From ${p.price}` : "Rate sent on WhatsApp"}</p>
          <WhatsAppLink
            topic={`the ${p.name} package (${p.hours.toLowerCase()})${context ? ` for ${context}` : ""}`}
            className="btn btn-light mt-4 w-full"
          >
            Ask about {p.name}
          </WhatsAppLink>
        </article>
      ))}
    </div>
  );
}

export function Delivery() {
  const items = [
    {
      k: "Instant",
      t: "Photos on the day",
      d: "Unedited photos sent straight away, so your team can post while the event is still running.",
    },
    {
      k: "24 hours",
      t: "Edited by tomorrow",
      d: "Colour-adjusted photos within 24 hours, with retouching and Photoshop work on request.",
    },
  ];
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule md:grid-cols-2">
      {items.map((x) => (
        <div key={x.k} className="bg-paper p-7 md:p-10">
          <p className="display text-[clamp(3rem,7vw,5.5rem)]">{x.k}</p>
          <h3 className="mt-6 text-lg font-bold tracking-[-0.02em]">{x.t}</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-600">{x.d}</p>
        </div>
      ))}
    </div>
  );
}

export function Steps() {
  const steps = [
    ["Message us", "Send your date, venue and event type on WhatsApp."],
    ["We shoot", "We arrive ready and capture the moments that matter."],
    ["You receive", "Instant unedited photos, or edited photos within 24 hours."],
  ];
  return (
    <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
      {steps.map(([t, d], i) => (
        <li key={t} className="border-t border-ink pt-5">
          <p className="eyebrow text-mute">Step 0{i + 1}</p>
          <h3 className="mt-4 text-2xl font-bold tracking-[-0.03em]">{t}</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">{d}</p>
        </li>
      ))}
    </ol>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="border-t border-ink">
      {faqs.map((f, i) => (
        <details key={f.q} className="border-b border-rule" open={i === 0}>
          <summary className="flex items-center justify-between gap-6 py-6">
            <h3 className="text-lg font-semibold tracking-[-0.02em] md:text-xl">{f.q}</h3>
            <span className="plus text-2xl font-light leading-none" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="max-w-3xl pb-7 text-[15px] leading-relaxed text-neutral-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Gallery({ images, alt }: { images: Img[]; alt: string }) {
  return (
    <div className="columns-2 gap-3 md:columns-3 md:gap-4">
      {images.map((im, i) => (
        <div key={im.src} className="mb-3 overflow-hidden rounded-xl bg-fog md:mb-4" style={{ aspectRatio: `${im.w}/${im.h}` }}>
          <Image
            src={im.src}
            alt={`${alt} – photo ${i + 1}`}
            width={im.w}
            height={im.h}
            sizes="(max-width: 768px) 50vw, 33vw"
            className="size-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}

export function AreaLinks() {
  const cards = [
    ...areas.map((a) => ({ id: a.id, href: areaPath(a), name: a.name, list: a.districts })),
    {
      id: "mont-kiara",
      href: "/photographer-mont-kiara/",
      name: "Mont Kiara",
      list: ["1 Mont Kiara", "163 Retail Park", "Plaza Mont Kiara", "Publika", "Solaris Dutamas", "Sri Hartamas"],
    },
  ];
  const order = ["kuala-lumpur", "mont-kiara", "petaling-jaya", "selangor"];
  cards.sort((x, y) => order.indexOf(x.id) - order.indexOf(y.id));
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule md:grid-cols-2">
      {cards.map((a) => (
        <Link key={a.id} href={a.href} className="group bg-paper p-7 transition-colors hover:bg-fog md:p-10">
          <div className="flex items-start justify-between gap-4">
            <h3 className="display text-4xl md:text-5xl">{a.name}</h3>
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-ink">
              <Arrow />
            </span>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-neutral-600">{a.list.join(" · ")}</p>
        </Link>
      ))}
    </div>
  );
}

export function Cta({ topic, title = "Check your date." }: { topic?: string; title?: string }) {
  return (
    <section className="bg-ink text-white">
      <div className="wrap section flex flex-col items-start gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-white/60">Booking takes one message</p>
          <h2 className="display mt-4 text-[clamp(3rem,9vw,8rem)]">{title}</h2>
          <p className="mt-6 max-w-md text-white/70">
            Tell us your date and venue in Kuala Lumpur or Selangor. You get availability and a rate on WhatsApp.
          </p>
        </div>
        <WhatsAppLink topic={topic} className="btn btn-light max-sm:w-full">
          Message on WhatsApp
        </WhatsAppLink>
      </div>
    </section>
  );
}
