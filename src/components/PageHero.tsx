import Image from "next/image";
import Link from "next/link";
import type { Img } from "@/data/services";

type Props = {
  crumbs: [string, string][];
  title: string;
  lede?: string;
  image?: Img;
  imageAlt?: string;
  children?: React.ReactNode;
  /** Render children as a row of small chips instead of full buttons. */
  chips?: boolean;
};

/** Dark top band used by every inner page. */
export function PageHero({ crumbs, title, lede, image, imageAlt = "", children, chips = false }: Props) {
  const actions = chips ? "chips chips-scroll mt-9" : "actions mt-8 md:mt-9";
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      {image && (
        <>
          <Image src={image.src} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
        </>
      )}
      <div className={`wrap relative pt-28 ${image ? "pb-12 md:pb-24 md:pt-56" : "pb-12 md:pb-20 md:pt-44"}`}>
        <nav aria-label="Breadcrumb" className="eyebrow text-white/60">
          <ol className="flex flex-wrap gap-x-2">
            {crumbs.map(([name, href], i) => (
              <li key={href} className="flex gap-x-2">
                {i < crumbs.length - 1 ? (
                  <>
                    <Link href={href} className="link">
                      {name}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                ) : (
                  <span aria-current="page" className="text-white">
                    {name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="display mt-6 max-w-5xl text-[clamp(2.5rem,7vw,6rem)]">{title}</h1>
        {lede && <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">{lede}</p>}
        {children && <div className={actions}>{children}</div>}
      </div>
    </section>
  );
}
