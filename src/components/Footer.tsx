import Image from "next/image";
import Link from "next/link";
import { areaPath, areas, servicePath, services } from "@/data/services";
import { site, wa } from "@/lib/site";
import { InstagramIcon, WhatsAppIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Image src="/mark-white.png" alt="Triple Frame logo" width={232} height={160} className="h-12 w-auto" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-mute">
            Freelance photographer and videographer serving Kuala Lumpur and Selangor.
          </p>
        </div>

        <div>
          <p className="eyebrow text-mute">Services</p>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={servicePath(s)} className="link">
                  {s.keyword} KL
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-mute">Explore</p>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              ["/packages/", "Packages"],
              ["/portfolio/", "Portfolio"],
              ["/locations/", "Locations"],
              ["/about/", "About"],
              ["/faq/", "FAQ"],
              ["/contact/", "Contact"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="link">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/photographer-mont-kiara/" className="link">
                Photographer in Mont Kiara
              </Link>
            </li>
            {areas.map((a) => (
              <li key={a.id}>
                <Link href={areaPath(a)} className="link">
                  Photographer in {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-mute">Contact</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href={wa()} target="_blank" rel="noopener" data-wa="footer" className="link inline-flex items-center gap-2">
                <WhatsAppIcon className="size-4" />
                {site.phone}
              </a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="me noopener" className="link inline-flex items-center gap-2">
                <InstagramIcon className="size-4" />
                {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-rule-dark">
        <div className="wrap flex flex-col gap-2 py-6 text-xs text-mute sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Triple Frame. Kuala Lumpur, Malaysia.</p>
          <p>Photography and videography in KL &amp; Selangor</p>
        </div>
      </div>
    </footer>
  );
}
