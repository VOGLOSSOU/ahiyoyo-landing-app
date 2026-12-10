"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import clsx from "clsx";

const slides = [
  {
    image: "/onboarding/sourcing.png",
    alt: "Agent Ahiyoyo en visioconférence avec un fournisseur dans une usine en Chine",
    tag: "Sourcing en Chine",
    icon: "fa-magnifying-glass",
    title: "Vos fournisseurs trouvés et vérifiés sur place",
  },
  {
    image: "/onboarding/groupage.png",
    alt: "Chargement de cartons Ahiyoyo dans un conteneur au port",
    tag: "Groupage",
    icon: "fa-boxes-stacked",
    title: "Vos colis regroupés : vous payez moins au CBM",
  },
  {
    image: "/onboarding/au-port.png",
    alt: "Navire porte-conteneurs, avion et camion Ahiyoyo au port au coucher du soleil",
    tag: "Expédition mer & air",
    icon: "fa-ship",
    title: "Acheminés jusqu’en Afrique, suivis à chaque étape",
  },
];

const SLIDE_DURATION_MS = 6000;

export default function HeroVisual() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // Start as "reduced" so nothing animates before the media query is known:
  // with the global reduced-motion rule, an animation would end at once and skip slides.
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // The active progress bar drives the rotation: when its fill animation ends,
  // the next slide shows. Pausing the animation therefore pauses the carousel.
  const next = useCallback(() => setActive((index) => (index + 1) % slides.length), []);

  const slide = slides[active];

  return (
    <div
      className="hero-visual relative h-[420px] sm:h-[520px] lg:absolute lg:top-0 lg:bottom-0 lg:right-0 lg:h-auto lg:w-[56%]"
      role="region"
      aria-roledescription="carrousel"
      aria-label="Ce que fait Ahiyoyo"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="hero-fade absolute inset-0 overflow-hidden">
        {slides.map((item, index) => (
          <div
            key={item.image}
            className={clsx("absolute inset-0 transition-opacity duration-1000 ease-out", index === active ? "opacity-100" : "opacity-0")}
            aria-hidden={index !== active}
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 56vw, 100vw"
              className={clsx("object-cover object-center dark:brightness-[.85]", index === active && !reducedMotion && "hero-kenburns")}
            />
          </div>
        ))}
      </div>

      <div className="absolute left-5 right-5 bottom-6 sm:left-auto sm:right-8 sm:bottom-10 sm:w-[340px] lg:left-[8%] lg:right-auto lg:bottom-[7%]">
        <div className="waybill !rounded-2xl border border-ink/10 p-5" aria-live="polite">
          <div key={active} className="hero-caption-in">
            <p className="font-mono-tag text-[10px] uppercase text-slate mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-amber/15 text-amber flex items-center justify-center"><i className={`fa-solid ${slide.icon} text-[10px]`} /></span>
              {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")} · {slide.tag}
            </p>
            <p className="font-display font-semibold leading-snug">{slide.title}</p>
          </div>
          <div className="mt-4 flex gap-2">
            {slides.map((item, index) => (
              <button
                key={item.image}
                type="button"
                onClick={() => setActive(index)}
                className="relative h-1.5 flex-1 rounded-full bg-ink/10 overflow-hidden"
                aria-label={`Afficher : ${item.tag}`}
                aria-current={index === active}
              >
                <span
                  key={index === active ? `run-${active}` : "idle"}
                  className={clsx(
                    "absolute inset-y-0 left-0 rounded-full bg-amber",
                    index < active && "w-full",
                    index > active && "w-0",
                    index === active && (reducedMotion ? "w-full" : "hero-progress"),
                  )}
                  onAnimationEnd={index === active ? next : undefined}
                  style={index === active && !reducedMotion ? { animationDuration: `${SLIDE_DURATION_MS}ms`, animationPlayState: paused ? "paused" : "running" } : undefined}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
