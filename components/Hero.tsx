import Link from "next/link";
import Reveal from "./Reveal";
import HeroVisual from "./HeroVisual";
import { MARKET_URL } from "@/lib/ecosystem";

export default function Hero() {
  return (
    <section className="pt-(--header-h) relative overflow-hidden">
      <div className="grain" />
      <div className="absolute -top-28 -left-28 w-80 h-80 rounded-full bg-amber/10 blur-3xl pointer-events-none" />
      <div className="relative flex flex-col lg:min-h-[calc(100svh-var(--header-h))] lg:flex-row lg:items-center">
        <HeroVisual />
        <div className="relative w-full max-w-7xl mx-auto px-5 md:px-6 pt-14 pb-4 md:pt-20 lg:py-24 order-first">
          <Reveal>
            <div className="max-w-xl">
              <a href={MARKET_URL} className="group mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full border border-ink/10 bg-paper/80 backdrop-blur-sm py-1.5 pl-1.5 pr-4 text-xs sm:text-sm shadow-sm transition hover:border-amber/50">
                <span className="rounded-full bg-amber text-[#111827] px-2.5 py-1 font-mono-tag text-[10px] font-bold">NOUVEAU</span>
                <span className="truncate"><span className="font-semibold text-ink">Découvrez Ahiyoyo Market</span><span className="hidden sm:inline text-slate"> · Bons plans et Made in Africa</span></span>
                <i className="fa-solid fa-arrow-right text-[10px] text-ink transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <h1 className="text-[2.65rem] sm:text-5xl md:text-6xl lg:text-[3.6rem] xl:text-[3.9rem] font-display font-bold leading-[1.14] tracking-[-.035em] mb-7">
                <span className="hl hl-ink hl-d1">Achetez</span>, <span className="hl hl-ink hl-d2">vendez</span> <span className="hl-link">et</span> <span className="hl hl-ink hl-d3">expédiez</span> <span className="hl-link">à</span> <span className="hl hl-amber hl-d4">l’international</span> <span className="hl-link">depuis</span> <span className="hl hl-amber hl-d5">l’Afrique</span>.
              </h1>
              <p className="text-slate text-base md:text-lg leading-relaxed max-w-xl mb-9">
                Gardez un œil sur toutes vos activités commerciales avec le reste du monde : <strong className="font-semibold text-ink">du paiement jusqu’à la livraison</strong>, sans les tracas habituels.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                <Link href="/suivi" className="btn-primary inline-flex items-center justify-center bg-amber text-[#111827] font-semibold px-7 py-4 rounded-full text-sm">
                  <i className="fa-solid fa-location-crosshairs mr-2" />Suivre un envoi
                </Link>
                <Link href="/comment-ca-marche" className="btn-ghost inline-flex items-center justify-center border border-ink/20 text-ink font-semibold px-7 py-4 rounded-full hover:bg-ink/5 text-sm backdrop-blur-sm">
                  Comment ça marche <i className="fa-solid fa-arrow-right ml-2 text-xs" />
                </Link>
              </div>
              <p className="mt-8 flex items-center gap-2 text-xs text-slate">
                <span className="w-8 h-8 rounded-full bg-amber/15 text-amber flex items-center justify-center"><i className="fa-solid fa-headset text-[11px]" /></span>
                Une équipe vous accompagne à chaque étape
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
