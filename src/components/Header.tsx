"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { wa } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

const nav = [
  { href: "/services/", label: "Services" },
  { href: "/packages/", label: "Packages" },
  { href: "/portfolio/", label: "Portfolio" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${
        solid || open ? "bg-ink" : "bg-transparent"
      }`}
    >
      <div className="wrap flex h-[68px] items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="Triple Frame home" onClick={() => setOpen(false)}>
          <Image src="/mark-white.png" alt="" width={232} height={160} className="h-8 w-auto" priority />
          <span className="whitespace-nowrap text-[15px] font-extrabold uppercase tracking-[-0.02em]">Triple Frame</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="link text-[13px] font-medium">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={wa()} target="_blank" rel="noopener" data-wa="header" aria-label="WhatsApp Triple Frame" className="btn btn-light btn-sm max-sm:w-[42px] max-sm:px-0">
            <WhatsAppIcon className="size-4" />
            <span className="max-sm:hidden">WhatsApp</span>
          </a>
          <button
            type="button"
            className="grid size-[42px] place-items-center md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-6">
              <span
                className={`absolute left-0 h-[1.5px] w-6 bg-white transition-transform duration-300 ${
                  open ? "top-[5px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-6 bg-white transition-transform duration-300 ${
                  open ? "top-[5px] -rotate-45" : "top-[10px]"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="wrap flex h-[calc(100dvh-68px)] flex-col justify-between bg-ink pb-10 pt-6 md:hidden" aria-label="Mobile">
          <ul>
            {nav.map((n) => (
              <li key={n.href} className="border-b border-rule-dark">
                <Link href={n.href} className="display block py-5 text-4xl" onClick={() => setOpen(false)}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="eyebrow text-mute">Kuala Lumpur · Petaling Jaya</p>
        </nav>
      )}
    </header>
  );
}
