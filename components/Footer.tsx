import Link from "next/link";
import Image from "next/image";
import { SUPPORT_PHONE_DISPLAY, SUPPORT_PHONE_TEL, whatsappUrl } from "@/lib/contact";
import { MARKET_URL } from "@/lib/ecosystem";

const agencies = [
  { country: "Bénin", flagCode: "bj", address: "Gbégamey, avant dernier von avant le carrefour Kossi en prenant le trafic local en quittant l'étoile Rouge, Cotonou", phone: "+229 01 91 08 41 41" },
  { country: "Togo", flagCode: "tg", address: "Zone administrative, Tokouin, Lomé", phone: "+228 71 53 18 42" },
  { country: "Côte d'Ivoire", flagCode: "ci", address: "Gbagba Lot 50, Quartier Savane, Bingerville, Abidjan", phone: "+225 07 13 59 37 75" },
];

const linkGroups = [
  {
    title: "Ahiyoyo",
    links: [
      { href: "/comment-ca-marche", label: "Comment ça marche" },
      { href: "/tarifs", label: "Adresses et tarifs" },
      { href: MARKET_URL, label: "Marketplace" },
      { href: "/suivi", label: "Suivre un envoi" },
      { href: "/blog", label: "Blog" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Légal",
    links: [
      { href: "/cgu", label: "Conditions générales" },
      { href: "/confidentialite", label: "Confidentialité" },
      { href: "https://ahiyoyo.com/mentions-legales/", label: "Mentions légales" },
    ],
  },
];

const emails = ["support@ahiyoyo.com", "contactahiyoyo@gmail.com"];

const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="flex items-center gap-2 font-display font-semibold text-white mb-5">
      <span className="w-1.5 h-4 rounded-full bg-amber" aria-hidden="true" />
      {children}
    </h4>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0f1012] text-white">
      {/* Perforated top edge, like the tear line of a waybill */}
      <div className="footer-perforation" aria-hidden="true" />
      <div className="grain" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-6 pt-14 md:pt-20">
        {/* Contact strip */}
        <div className="rounded-[1.6rem] bg-amber text-[#111827] p-6 md:p-8 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10 mb-14 md:mb-16">
          <div className="flex items-center gap-4 lg:flex-1">
            <span className="w-14 h-14 rounded-2xl bg-[#111827] text-amber flex items-center justify-center text-xl flex-shrink-0 -rotate-6">
              <i className="fa-solid fa-headset" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display font-bold text-xl md:text-2xl leading-tight">Une question ? Nous vous écoutons.</p>
              <p className="text-sm text-[#111827]/70 mt-1">Notre équipe vous répond par téléphone, WhatsApp ou e-mail.</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={SUPPORT_PHONE_TEL} className="btn-primary inline-flex items-center justify-center gap-2 rounded-full bg-[#111827] text-white font-semibold px-6 py-3.5 text-sm whitespace-nowrap">
              <i className="fa-solid fa-phone-volume text-amber" aria-hidden="true" />{SUPPORT_PHONE_DISPLAY}
            </a>
            <a href={whatsappUrl("Bonjour Ahiyoyo, j’ai une question.")} target="_blank" rel="noreferrer" className="btn-ghost inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#111827] font-semibold px-6 py-3 text-sm whitespace-nowrap hover:bg-[#111827]/10">
              <i className="fa-brands fa-whatsapp text-base" aria-hidden="true" />WhatsApp
            </a>
            <a href={`mailto:${emails[0]}`} className="btn-ghost inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#111827] font-semibold px-6 py-3 text-sm whitespace-nowrap hover:bg-[#111827]/10">
              <i className="fa-solid fa-envelope" aria-hidden="true" />E-mail
            </a>
          </div>
        </div>

        <div className="grid gap-12 lg:gap-10 lg:grid-cols-[1.4fr_1fr]">
          {/* Brand */}
          <div>
            <Image src="/ahiyoyo.png" alt="Ahiyoyo" width={512} height={167} className="h-9 w-auto mb-5" />
            <p className="text-white/60 text-[15px] leading-relaxed max-w-xs mb-6">
              Votre partenaire pour acheter, vendre et expédier entre l&apos;Afrique et l&apos;international. Rapide, sûr et transparent.
            </p>
            <ul className="space-y-2.5 text-sm">
              {emails.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`} className="group inline-flex items-center gap-2.5 text-white/70 hover:text-white transition">
                    <span className="w-8 h-8 rounded-full bg-white/[.06] text-amber flex items-center justify-center group-hover:bg-amber group-hover:text-[#111827] transition">
                      <i className="fa-solid fa-envelope text-xs" aria-hidden="true" />
                    </span>
                    {email}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 lg:justify-self-end lg:gap-16">
            {linkGroups.map((group) => (
              <div key={group.title}>
                <FooterHeading>{group.title}</FooterHeading>
                <ul className="space-y-3 text-sm">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="footer-link text-white/60 hover:text-white">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Agencies */}
        <div className="mt-12 md:mt-14">
          <FooterHeading>Nos agences</FooterHeading>
          <ul className="grid gap-4 md:grid-cols-3">
            {agencies.map((agency) => (
              <li key={agency.country} className="flex flex-col rounded-2xl bg-white/[.04] border border-white/[.08] p-5 hover:border-amber/40 transition-colors">
                <p className="font-display font-semibold flex items-center gap-2 mb-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element -- fixed-size decorative flag icon, no need for next/image optimization */}
                  <img src={`https://flagcdn.com/${agency.flagCode}.svg`} alt="" className="w-6 h-4 rounded-[3px] object-cover flex-shrink-0 border border-white/15" />
                  {agency.country}
                </p>
                <p className="text-white/55 text-sm leading-relaxed mb-4 flex-1">
                  <i className="fa-solid fa-location-dot text-amber/80 mr-1.5" aria-hidden="true" />{agency.address}
                </p>
                <a href={telHref(agency.phone)} className="inline-flex items-center gap-2 text-sm font-semibold text-amber hover:text-white transition">
                  <i className="fa-solid fa-phone text-xs" aria-hidden="true" />{agency.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 md:mt-16 py-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-white/45">
          <p>
            © {new Date().getFullYear()} <span className="text-white/70 font-semibold">NEW MARKETS TECHNOLOGIES SAS</span>. Tous droits réservés.
          </p>
          <a href="https://app.ahiyoyo.com" className="inline-flex items-center gap-2 text-white/70 hover:text-amber transition font-semibold">
            <i className="fa-solid fa-user text-xs" aria-hidden="true" />Accéder à mon compte
            <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Oversized wordmark fading out at the very bottom */}
      <p className="footer-wordmark relative select-none text-center font-display font-bold leading-none tracking-[-.06em]" aria-hidden="true">
        ahiyoyo
      </p>
    </footer>
  );
}
