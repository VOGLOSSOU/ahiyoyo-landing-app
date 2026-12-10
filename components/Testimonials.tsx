import Reveal from "./Reveal";

const testimonials = [
  {
    quote: "Grâce à Ahiyoyo, j'ai pu lister mes produits sur Jumia et Yango CI sans stress. L'équipe gère la logistique, les paiements et les livraisons — moi je me concentre sur la production !",
    name: "Doris Bide",
    company: "Fondatrice de BISKUITI, Cotonou, Bénin",
  },
  {
    quote: "Je m'approvisionne depuis la Chine grâce à Ahiyoyo. Les vérifications avant expédition et la logistique abordable ont rendu mes importations beaucoup plus simples et rapides.",
    name: "Faizath Bouanra",
    company: "Gérante de ROYAL SHOP, Cotonou, Bénin",
  },
  {
    quote: "J’ai pu comparer les options avant de lancer mon achat. Le devis était clair et j’ai su exactement quelles étapes allaient suivre jusqu’à la réception.",
    name: "Cliente Ahiyoyo",
    company: "Commerçante en ligne, Lomé, Togo",
  },
  {
    quote: "Le suivi avec une seule référence m’évite de relancer plusieurs personnes. Je retrouve le statut, le trajet et les informations utiles au même endroit.",
    name: "Client Ahiyoyo",
    company: "Importateur, Abidjan, Côte d’Ivoire",
  },
  {
    quote: "L’équipe m’a accompagné pour préparer mon premier envoi international. Les consignes étaient simples et chaque étape m’a été expliquée clairement.",
    name: "Cliente Ahiyoyo",
    company: "Créatrice artisanale, Cotonou, Bénin",
  },
  {
    quote: "Ahiyoyo nous aide à coordonner nos achats et nos expéditions sans disperser les informations. Nous gagnons du temps dans le suivi de nos opérations.",
    name: "Client Ahiyoyo",
    company: "Responsable de PME, Porto-Novo, Bénin",
  }
];

const FLAGS: Record<string, string> = { "Bénin": "bj", "Togo": "tg", "Côte d’Ivoire": "ci" };

// "Fondatrice de BISKUITI, Cotonou, Bénin" -> role, city, country
function splitCompany(company: string) {
  const parts = company.split(",").map((part) => part.trim());
  const country = parts.length >= 3 ? parts.pop()! : "";
  const city = parts.length >= 2 ? parts.pop()! : "";
  return { role: parts.join(", "), city, country };
}

function initials(name: string) {
  if (/^Client/i.test(name)) return null;
  return name.split(/\s+/).map((word) => word[0]).join("").slice(0, 2).toUpperCase();
}

// Cards cycle through three looks so the strip has rhythm: paper, amber, dark.
const VARIANTS = [
  { card: "bg-paper-alt text-ink border border-ink/8", quote: "text-ink/90", meta: "text-slate", badge: "bg-amber/15 text-amber", avatar: "bg-amber text-[#111827]", rule: "border-ink/15" },
  { card: "bg-amber text-[#111827] -rotate-[1.5deg]", quote: "text-[#111827]", meta: "text-[#111827]/70", badge: "bg-[#111827] text-amber", avatar: "bg-[#111827] text-amber", rule: "border-[#111827]/25" },
  { card: "bg-navy text-white", quote: "text-white/90", meta: "text-white/60", badge: "bg-amber/15 text-amber", avatar: "bg-amber text-[#111827]", rule: "border-white/15" },
];

function TestimonialGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="testimonials-group flex items-center gap-6 pr-6 py-6" aria-hidden={duplicate || undefined}>
      {testimonials.map((testimonial, index) => {
        const look = VARIANTS[index % VARIANTS.length];
        const { role, city, country } = splitCompany(testimonial.company);
        const letters = initials(testimonial.name);
        return (
          <figure
            key={`${duplicate ? "duplicate-" : ""}${testimonial.name}-${index}`}
            className={`testimonial-card relative overflow-hidden rounded-[1.6rem] w-[min(86vw,380px)] sm:w-[410px] min-h-[20rem] p-7 md:p-8 flex flex-col flex-shrink-0 shadow-[0_24px_50px_-30px_rgba(0,0,0,.45)] ${look.card}`}
          >
            <i className="fa-solid fa-quote-right absolute -right-2 -top-4 text-[7.5rem] opacity-[.07] pointer-events-none" aria-hidden="true" />
            <div className="flex items-center justify-between mb-6">
              <span className={`w-11 h-11 rounded-full flex items-center justify-center ${look.badge}`}>
                <i className="fa-solid fa-quote-left" aria-hidden="true" />
              </span>
              {country && (
                <span className={`inline-flex items-center gap-2 font-mono-tag text-[10px] uppercase ${look.meta}`}>
                  {FLAGS[country] && (
                    // eslint-disable-next-line @next/next/no-img-element -- fixed-size decorative flag icon
                    <img src={`https://flagcdn.com/${FLAGS[country]}.svg`} alt="" className="w-5 h-3.5 rounded-[2px] object-cover" />
                  )}
                  {country}
                </span>
              )}
            </div>
            <blockquote className={`text-[15px] md:text-base leading-relaxed font-medium flex-1 ${look.quote}`}>
              {testimonial.quote}
            </blockquote>
            <figcaption className={`mt-7 pt-5 border-t border-dashed flex items-center gap-3.5 ${look.rule}`}>
              <span className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 font-display font-bold text-sm ${look.avatar}`} aria-hidden="true">
                {letters ?? <i className="fa-solid fa-user text-sm" />}
              </span>
              <span className="min-w-0">
                <span className="block font-display font-bold text-sm truncate">{testimonial.name}</span>
                <span className={`block text-xs mt-0.5 truncate ${look.meta}`}>
                  {role}{city && <> · <i className="fa-solid fa-location-dot text-[10px] mx-0.5" aria-hidden="true" />{city}</>}
                </span>
              </span>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="temoignages" className="py-16 md:py-24 overflow-hidden">
      <div className="max-w-4xl mx-auto px-5 md:px-6">
        <Reveal className="text-center mb-8 md:mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-display font-bold leading-[1.25] mb-4">Ce que disent nos <span className="hl hl-amber hl-d1">clients</span></h2>
          <p className="text-slate text-base md:text-lg leading-relaxed">Des commerçants, importateurs et exportateurs qui utilisent déjà Ahiyoyo pour simplifier leurs échanges avec le reste du monde.</p>
        </Reveal>

      </div>
      <Reveal>
        <div className="testimonials-marquee relative" aria-label="Témoignages de clients Ahiyoyo">
          <div className="testimonials-track flex w-max">
            <TestimonialGroup />
            <TestimonialGroup duplicate />
          </div>
          <div className="testimonials-fade-left absolute inset-y-0 left-0 w-8 sm:w-24 pointer-events-none z-10" />
          <div className="testimonials-fade-right absolute inset-y-0 right-0 w-8 sm:w-24 pointer-events-none z-10" />
        </div>
      </Reveal>
    </section>
  );
}
