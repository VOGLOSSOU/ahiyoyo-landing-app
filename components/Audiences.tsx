import Reveal from "./Reveal";
import { whatsappUrl } from "@/lib/contact";

const audiences = [
  { icon: "fa-store", title: "Commerçants", desc: "Approvisionnez votre boutique sans multiplier les intermédiaires." },
  { icon: "fa-cart-shopping", title: "E-commerçants", desc: "Testez des produits et alimentez vos canaux de vente." },
  { icon: "fa-building", title: "PME & industries", desc: "Faites venir équipements, intrants et marchandises." },
  { icon: "fa-palette", title: "Artisans & producteurs", desc: "Envoyez vos créations vers de nouveaux marchés." },
  { icon: "fa-arrow-right-to-city", title: "Importateurs", desc: "Structurez vos achats et vos flux internationaux." },
  { icon: "fa-arrow-up-right-dots", title: "Exportateurs", desc: "Préparez et acheminez vos produits hors d’Afrique." },
];

export default function Audiences() {
  return (
    <section className="pt-16 md:pt-24 pb-12 md:pb-16 bg-paper-alt">
      <div className="max-w-6xl mx-auto px-5 md:px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <h2 className="text-3xl md:text-4xl font-display font-bold leading-[1.25] mb-4">Une plateforme pensée pour ceux qui font <span className="hl hl-ink hl-d1">circuler</span> des produits.</h2>
          <p className="text-slate leading-relaxed">Que vous commenciez avec un carton ou pilotiez des flux réguliers, Ahiyoyo adapte son accompagnement à votre activité.</p>
        </Reveal>
        <Reveal stagger>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {audiences.map((audience, index) => (
              <article key={audience.title} className="audience-card group relative overflow-hidden rounded-2xl border border-ink/8 bg-paper p-6 md:p-7">
                <div className="flex items-start justify-between mb-6">
                  <span className="w-14 h-14 rounded-2xl bg-amber/15 text-amber flex items-center justify-center text-xl transition-all duration-300 group-hover:bg-amber group-hover:text-[#111827] group-hover:-rotate-6">
                    <i className={`fa-solid ${audience.icon}`} aria-hidden="true" />
                  </span>
                  <span className="font-mono-tag text-xs text-slate/60 transition-colors group-hover:text-amber">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-display font-bold text-lg md:text-xl mb-2">{audience.title}</h3>
                <p className="text-slate text-sm leading-relaxed">{audience.desc}</p>
              </article>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <p className="mt-8 md:mt-10 text-center text-sm text-slate">
            Votre activité n’est pas dans la liste ?{" "}
            <a href={whatsappUrl("Bonjour Ahiyoyo, je voudrais vous parler de mon activité.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-ink underline decoration-amber decoration-2 underline-offset-4 hover:decoration-[3px]">
              Parlez-nous-en <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true" />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
