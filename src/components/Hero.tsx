"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type Slide = { src: string; alt: string; label: string; video?: string };

/** Full-bleed hero: cross-fading slides (photo or video) behind whatever children are passed. */
export function Hero({ slides, children }: { slides: Slide[]; children: React.ReactNode }) {
  const [i, setI] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = () => {
    if (timer.current) clearInterval(timer.current);
    if (slides.length < 2) return;
    timer.current = setInterval(() => setI((v) => (v + 1) % slides.length), 6500);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    start();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slides.length]);

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-white">
      {slides.map((s, n) => (
        <div key={s.src} className="slide absolute inset-0" data-on={n === i} aria-hidden={n !== i}>
          {s.video ? (
            <video
              className="size-full object-cover"
              src={s.video}
              poster={s.src}
              autoPlay
              muted
              loop
              playsInline
              preload={n === 0 ? "auto" : "none"}
              aria-label={s.alt}
            />
          ) : (
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes="100vw"
              priority={n === 0}
              loading={n === 0 ? undefined : "lazy"}
              className="object-cover"
            />
          )}
        </div>
      ))}
      <div className="absolute inset-0 bg-black/45" aria-hidden="true" />

      <div className="wrap relative pb-7 pt-28 md:pb-14 md:pt-32">
        {children}

        {slides.length > 1 && (
          <div className="mt-9 flex items-center md:mt-12 justify-between gap-6 border-t border-white/25 pt-5 md:pr-20">
            <p className="eyebrow whitespace-nowrap" aria-live="polite">
              <span className="text-white/60 max-sm:hidden">Now showing · </span>
              {slides[i].label}
            </p>
            <div className="flex gap-2">
              {slides.map((s, n) => (
                <button
                  key={s.src}
                  type="button"
                  aria-label={`Show ${s.label}`}
                  aria-current={n === i}
                  onClick={() => {
                    setI(n);
                    start();
                  }}
                  className="grid h-6 place-items-center"
                >
                  <span className={`block h-[2px] transition-all duration-300 ${n === i ? "w-10 bg-white" : "w-5 bg-white/40"}`} />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
