import Image from "next/image";
import Reveal from "./Reveal";
import { MARKET_URL } from "@/lib/ecosystem";

// Product pictures come from market.ahiyoyo.com (copied into public/market).
// Prices and stock change in real time on the marketplace, so none are shown here.
const dealPictures = [
  { src: "/market/papier.webp", alt: "Carton de mouchoirs", className: "left-[4%] bottom-[6%] -rotate-[9deg] z-10" },
  { src: "/market/cerf.webp", alt: "Coffret beauté cerf blanc et or", className: "left-[30%] bottom-[16%] rotate-[3deg] z-20" },
  { src: "/market/ciel.webp", alt: "Coffret beauté « Ciel étoilé »", className: "left-[56%] bottom-[4%] rotate-[11deg] z-10" },
];

const africaProducts = [
  { src: "/market/b_soja.webp", alt: "Lait de soja BAO", width: 130, height: 480, className: "h-[88%]" },
  { src: "/market/b_milky.webp", alt: "Lait de vache Milky BAO", width: 130, height: 480, className: "h-full" },
  { src: "/market/b_mangue.webp", alt: "Jus de mangue BAO", width: 130, height: 480, className: "h-[88%]" },
  { src: "/market/b_teli_trad.webp", alt: "Farine TéliBAO traditionnelle", width: 360, height: 480, className: "h-[78%]" },
];

// Mobile Money operators accepted on the marketplace (logos in public/mobile-money).
const operators = [
  { src: "/mobile-money/mtn-momo.webp", name: "MTN MoMo" },
  { src: "/mobile-money/moov-money.webp", name: "Moov Money" },
  { src: "/mobile-money/celtiis-cash.webp", name: "Celtiis Cash" },
];

const benefits = [
  { icon: "fa-user-slash", title: "Sans créer de compte", text: "Vous commandez en quelques clics." },
  { icon: "fa-mobile-screen-button", title: "Mobile Money", text: "MTN, Moov et Celtiis." },
  { icon: "fa-hand-holding-dollar", title: "Paiement à la livraison", text: "À Cotonou et Parakou." },
  { icon: "fa-receipt", title: "Livraison affichée", text: "Son prix s’affiche avant de valider." },
];

function Chip({ children, tone }: { children: React.ReactNode; tone: "dark" | "amber" }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${tone === "dark" ? "bg-white/10 text-white/85" : "bg-[#111827]/10 text-[#111827]"}`}>
      {children}
    </span>
  );
}

export default function MarketplaceSection() {
  return (
    <section id="marketplace" className="relative overflow-hidden bg-paper py-16 md:py-24">
      <div className="grain" />
      <div className="relative max-w-7xl mx-auto px-5 md:px-6">
        <Reveal className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-end mb-10 md:mb-12">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#111827] text-amber px-4 py-1.5 font-mono-tag text-[10px] uppercase mb-5">
              <span className="relative flex w-2 h-2"><span className="absolute inset-0 rounded-full bg-amber animate-ping opacity-70" /><span className="relative w-2 h-2 rounded-full bg-amber" /></span>
              Nouveau · Ahiyoyo Market
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold leading-[1.2] tracking-[-.02em] mb-4">
              Des bons plans et du Made&nbsp;in&nbsp;Africa, <span className="text-slate">en quelques clics.</span>
            </h2>
            <p className="text-slate md:text-lg leading-relaxed max-w-xl">
              La marketplace Ahiyoyo vous livre des produits importés à prix cassés et le meilleur des producteurs africains.
            </p>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-3">
            <a href={MARKET_URL} className="btn-primary group inline-flex items-center gap-3 rounded-full bg-amber text-[#111827] font-semibold pl-6 pr-2 py-2 text-base shadow-lg shadow-amber/25">
              Visiter la marketplace
              <span className="w-10 h-10 rounded-full bg-[#111827] text-amber flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                <i className="fa-solid fa-arrow-up" aria-hidden="true" />
              </span>
            </a>
            <p className="flex items-center gap-2 text-xs text-slate">
              <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Stock mis à jour en temps réel · <span className="font-mono-tag">market.ahiyoyo.com</span>
            </p>
          </div>
        </Reveal>

        <Reveal stagger>
          <div className="grid gap-5 lg:grid-cols-2">
            {/* Rayon 01: Bons plans */}
            <a href={MARKET_URL} className="market-card group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-navy text-white ring-1 ring-white/10 p-7 md:p-9 lg:min-h-[27rem]">
              <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-amber/15 blur-3xl pointer-events-none" />
              <div className="relative flex items-center justify-between mb-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-amber text-[#111827] px-3 py-1.5 text-xs font-bold">
                  <i className="fa-solid fa-bolt" aria-hidden="true" />Ventes flash
                </span>
                <span className="font-mono-tag text-[10px] text-white/50">RAYON 01</span>
              </div>
              <div className="relative lg:max-w-[46%]">
                <h3 className="font-display font-bold text-3xl md:text-4xl mb-3">Bons plans</h3>
                <p className="text-white/70 leading-relaxed mb-5">Des prix cassés et des ventes flash sur des produits importés.</p>
                <div className="flex flex-wrap gap-2 mb-7">
                  <Chip tone="dark">Cartons de mouchoirs</Chip>
                  <Chip tone="dark">Coffrets beauté</Chip>
                </div>
              </div>
              <div className="relative h-56 sm:h-64 lg:absolute lg:right-4 lg:bottom-4 lg:w-[54%] lg:h-[72%]" aria-hidden="true">
                {dealPictures.map((picture) => (
                  <div key={picture.src} className={`market-polaroid absolute w-[44%] aspect-square overflow-hidden rounded-2xl border-4 border-white/90 shadow-2xl shadow-black/40 ${picture.className}`}>
                    <Image src={picture.src} alt={picture.alt} fill sizes="(min-width: 1024px) 14vw, 40vw" className="object-cover" />
                  </div>
                ))}
              </div>
              <span className="relative mt-auto inline-flex w-fit items-center gap-2 text-sm font-semibold text-amber group-hover:gap-3 transition-all">
                Voir les bons plans <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </span>
            </a>

            {/* Rayon 02: Made in Africa */}
            <a href={MARKET_URL} className="market-card group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-amber text-[#111827] p-7 md:p-9 lg:min-h-[27rem]">
              <div className="absolute -left-16 -bottom-24 w-72 h-72 rounded-full bg-white/30 blur-3xl pointer-events-none" />
              <div className="relative flex items-center justify-between mb-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#111827] text-white px-3 py-1.5 text-xs font-bold">
                  {/* eslint-disable-next-line @next/next/no-img-element -- fixed-size decorative flag icon */}
                  <img src="https://flagcdn.com/bj.svg" alt="" className="w-4 h-3 rounded-[2px] object-cover" />Fabriqué au Bénin
                </span>
                <span className="font-mono-tag text-[10px] text-[#111827]/60">RAYON 02</span>
              </div>
              <div className="relative lg:max-w-[46%]">
                <h3 className="font-display font-bold text-3xl md:text-4xl mb-3">Made in Africa</h3>
                <p className="text-[#111827]/75 leading-relaxed mb-5">Les laits, jus et farines BAO, fabriqués au Bénin.</p>
                <div className="flex flex-wrap gap-2 mb-7">
                  <Chip tone="amber">Laits</Chip>
                  <Chip tone="amber">Jus</Chip>
                  <Chip tone="amber">Farines</Chip>
                </div>
              </div>
              <div className="relative h-56 sm:h-64 lg:absolute lg:right-6 lg:bottom-8 lg:w-[48%] lg:h-[54%]" aria-hidden="true">
                <div className="absolute inset-x-0 bottom-0 h-3 rounded-full bg-[#111827]/15 blur-[2px]" />
                <div className="absolute inset-x-2 bottom-2 top-0 flex items-end justify-center gap-1 sm:gap-2">
                  {africaProducts.map((product) => (
                    <Image
                      key={product.src}
                      src={product.src}
                      alt={product.alt}
                      width={product.width}
                      height={product.height}
                      className={`market-bottle w-auto drop-shadow-[0_14px_18px_rgba(0,0,0,.25)] ${product.className}`}
                    />
                  ))}
                </div>
              </div>
              <span className="relative mt-auto inline-flex w-fit items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all">
                Voir le Made in Africa <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal stagger>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => benefit.title === "Mobile Money" ? (
              <li key={benefit.title} className="flex flex-col justify-center gap-3 rounded-2xl border border-ink/8 bg-paper-alt p-5">
                <span className="flex items-center justify-between gap-3">
                  <span className="font-display font-semibold">Mobile Money</span>
                  <span className="text-xs text-slate">Payez avec</span>
                </span>
                <span className="flex items-center gap-2">
                  {operators.map((operator) => (
                    <Image
                      key={operator.name}
                      src={operator.src}
                      alt={operator.name}
                      title={operator.name}
                      width={240}
                      height={144}
                      className="h-auto w-[30%] max-w-16 rounded-lg shadow-[0_6px_14px_-8px_rgba(0,0,0,.45)] transition-transform duration-300 hover:-translate-y-0.5"
                    />
                  ))}
                </span>
              </li>
            ) : (
              <li key={benefit.title} className="flex items-center gap-4 rounded-2xl border border-ink/8 bg-paper-alt p-5">
                <span className="w-11 h-11 rounded-xl bg-amber/15 text-amber flex items-center justify-center flex-shrink-0">
                  <i className={`fa-solid ${benefit.icon}`} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display font-semibold">{benefit.title}</span>
                  <span className="block text-sm text-slate">{benefit.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
