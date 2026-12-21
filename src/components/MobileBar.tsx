"use client";

import { useEffect, useState } from "react";
import { wa } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

/** Phone-only WhatsApp bar. Slides in once the hero's own button has scrolled away. */
export function MobileBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={wa()}
      target="_blank"
      rel="noopener"
      data-wa="mobile-bar"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 flex h-[calc(60px+env(safe-area-inset-bottom))] items-center justify-center gap-2.5 border-t border-white/15 bg-ink pb-[env(safe-area-inset-bottom)] text-[15px] font-semibold text-white transition-transform duration-300 ease-out motion-reduce:transition-none md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <WhatsAppIcon className="size-5" />
      Check my date on WhatsApp
    </a>
  );
}
