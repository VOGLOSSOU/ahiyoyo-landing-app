import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

type Path = {
  image: string;
  imageAlt: string;
  tag: string;
  icon: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  external?: boolean;
};

const paths: Path[] = [
  {
    image: "/onboarding/3.jpg",
    imageAlt: "Rencontre de l’équipe Ahiyoyo avec un fournisseur en Chine",
    tag: "Sourcing",
    icon: "fa-magnifying-glass",
    title: "Acheter en Chine",
    text: "Dites-nous ce que vous cherchez : nous trouvons le fournisseur, vérifions la marchandise et payons pour vous.",
    cta: "Demander un devis",
    href: "https://app.ahiyoyo.com/nouvelle-demande",
    external: true,
  },
  {
    image: "/onboarding/1.jpg",
    imageAlt: "Cartons chargés dans un conteneur de groupage",
    tag: "Groupage",
    icon: "fa-ship",
    title: "Expédier en groupage",
    text: "Maritime ou aérien : partagez un conteneur et payez seulement votre part, au CBM ou au kilo.",
    cta: "Voir les départs et tarifs",
    href: "/tarifs",
  },
  {
    image: "/onboarding/2.jpg",
    imageAlt: "Agent Ahiyoyo devant un conteneur rempli de colis étiquetés Ahiyoyo",
    tag: "Suivi",
    icon: "fa-location-crosshairs",
    title: "Suivre un envoi",
    text: "Une seule référence suffit pour savoir où en est votre colis ou votre commande, à chaque étape.",
    cta: "Suivre mon envoi",
    href: "/suivi",
  },
];

function PathCard({ path, index }: { path: Path; index: number }) {
  const content = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={path.image}
          alt={path.imageAlt}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-paper/95 text-ink px-3 py-1.5 font-mono-tag text-[10px] uppercase shadow-sm">
          <span className="font-bold text-[#111827] bg-amber rounded-full px-1.5 py-0.5">{String(index + 1).padStart(2, "0")}</span>
          {path.tag}
        </span>
        <span className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#111827] text-amber flex items-center justify-center transition-transform duration-300 group-hover:rotate-45" aria-hidden="true">
          <i className="fa-solid fa-arrow-up" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className="flex items-center gap-3 font-display font-bold text-xl md:text-2xl mb-3">
          <span className="w-10 h-10 rounded-xl bg-amber/15 text-amber flex items-center justify-center flex-shrink-0">
            <i className={`fa-solid ${path.icon} text-base`} aria-hidden="true" />
          </span>
          {path.title}
        </h3>
        <p className="text-slate text-sm md:text-[15px] leading-relaxed mb-6">{path.text}</p>
        <span className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-amber text-[#111827] text-sm font-semibold px-5 py-2.5 transition group-hover:gap-3">
          {path.cta} <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
        </span>
      </div>
    </>
  );

  const className = "group lift flex flex-col h-full overflow-hidden rounded-[1.6rem] bg-paper text-ink shadow-[0_24px_50px_-28px_rgba(0,0,0,.45)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#111827]/40";

  return path.external ? (
    <a href={path.href} className={className}>{content}</a>
  ) : (
    <Link href={path.href} className={className}>{content}</Link>
  );
}

export default function ServicePaths() {
  return (
    <section className="relative overflow-hidden bg-amber text-[#111827] py-16 md:py-24">
      <div className="grain" />
      <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-white/25 blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-5 md:px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#111827] text-amber px-4 py-1.5 font-mono-tag text-[10px] uppercase mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber" />Nos services
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold leading-[1.15] tracking-[-.02em] mb-4">
            Comment pouvons-nous vous <span className="hl hl-dark hl-d1">aider</span> aujourd’hui ?
          </h2>
          <p className="text-[#111827]/75 md:text-lg">Choisissez votre parcours, on s’occupe du reste.</p>
        </Reveal>
        <Reveal stagger>
          <div className="grid gap-5 md:gap-6 md:grid-cols-3">
            {paths.map((path, index) => (
              <PathCard key={path.title} path={path} index={index} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
