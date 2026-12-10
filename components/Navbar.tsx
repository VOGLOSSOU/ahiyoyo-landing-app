"use client";

import Link from "next/link";
import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "@/app/theme-provider";
import { SUPPORT_PHONE_DISPLAY, SUPPORT_PHONE_TEL, whatsappUrl } from "@/lib/contact";

function ThemeToggleButton({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre"}
      className={`theme-toggle w-10 h-10 rounded-full border border-ink/15 flex items-center justify-center text-ink ${className}`}
    >
      <i className={`fa-solid ${theme === "dark" ? "fa-sun" : "fa-moon"}`} aria-hidden="true" />
    </button>
  );
}

function TrackingSearch({ className = "", onSubmitted }: { className?: string; onSubmitted?: () => void }) {
  const router = useRouter();
  const [reference, setReference] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const query = reference.trim();
    router.push(query ? `/suivi?q=${encodeURIComponent(query)}` : "/suivi");
    setReference("");
    onSubmitted?.();
  };

  return (
    <form onSubmit={submit} role="search" className={`items-center h-11 rounded-full bg-paper-alt border border-ink/8 focus-within:border-amber focus-within:ring-2 focus-within:ring-amber/20 overflow-hidden ${className}`}>
      <i className="fa-solid fa-box text-amber text-sm pl-4 pr-1" aria-hidden="true" />
      <label htmlFor={`tracking-search${onSubmitted ? "-mobile" : ""}`} className="sr-only">Référence du colis ou de la commande</label>
      <input
        id={`tracking-search${onSubmitted ? "-mobile" : ""}`}
        value={reference}
        onChange={(event) => setReference(event.target.value)}
        placeholder="Suivre mon colis ou ma commande"
        autoComplete="off"
        className="flex-1 min-w-0 h-full !bg-transparent px-2 text-sm text-ink placeholder:text-slate focus:outline-none"
      />
      <button type="submit" aria-label="Rechercher" className="h-full px-5 bg-amber text-[#111827] hover:brightness-105 transition">
        <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
      </button>
    </form>
  );
}

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"start" | "activities" | "legal" | null>(null);

  useEffect(() => {
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (dropdown: "start" | "activities" | "legal") => {
    setOpenDropdown((current) => current === dropdown ? null : dropdown);
  };

  return (
    <header ref={navRef} className="fixed top-0 left-0 right-0 z-50">
      <nav className="bg-paper/90 backdrop-blur-sm" style={{ boxShadow: "0 1px 0 rgba(20,22,31,.08)" }}>
      <div className="max-w-7xl mx-auto px-5 md:px-6 h-16 lg:h-[4.25rem] flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center flex-shrink-0" onClick={closeMenu}>
          <Image src="/ahiyoyo.png" alt="Ahiyoyo" width={512} height={167} priority className="h-8 lg:h-9 w-auto" />
        </Link>

        <TrackingSearch className="hidden lg:flex flex-1 max-w-md ml-auto mr-4" />

        <div className="flex items-center gap-2 lg:gap-4">
          <a href={SUPPORT_PHONE_TEL} className="group hidden lg:flex items-center gap-3" aria-label={`Appeler le service client au ${SUPPORT_PHONE_DISPLAY}`}>
            <span className="w-11 h-11 rounded-full bg-amber text-[#111827] flex items-center justify-center shadow-md shadow-amber/30 transition-transform group-hover:-translate-y-0.5">
              <i className="fa-solid fa-phone-volume" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block font-display font-bold text-lg text-ink whitespace-nowrap tracking-tight">{SUPPORT_PHONE_DISPLAY}</span>
              <span className="block text-xs text-slate whitespace-nowrap">Nous vous écoutons</span>
            </span>
          </a>
          <ThemeToggleButton className="hidden sm:flex" />
          <a href="https://app.ahiyoyo.com" aria-label="Mon compte Ahiyoyo" className="lg:hidden btn-primary bg-navy text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2.5 rounded-full whitespace-nowrap">
            <i className="fa-solid fa-user sm:mr-2" /><span className="hidden sm:inline">Mon compte</span>
          </a>
          <button
            type="button"
            className="lg:hidden w-10 h-10 rounded-full border border-ink/15 flex items-center justify-center"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="hidden lg:block border-t border-ink/8">
        <div className="max-w-7xl mx-auto px-5 md:px-6 h-[3.25rem] flex items-center justify-between gap-6">
        <div className="flex items-center gap-1 text-[15px] font-semibold text-ink/80 whitespace-nowrap">
          <Link href="/suivi" className="nav-link" aria-current={current("/suivi")}>Suivi</Link>
          <Link href="/tarifs" className="nav-link" aria-current={current("/tarifs")}>Adresses et tarifs</Link>
          <Link href="/blog" className="nav-link" aria-current={current("/blog")}>Blog</Link>
          <Link href="/faq" className="nav-link" aria-current={current("/faq")}>FAQ</Link>
          <div className="relative group/dropdown">
            <button type="button" onClick={() => toggleDropdown("start")} className="nav-link flex items-center gap-2" aria-expanded={openDropdown === "start"} aria-haspopup="menu">
              Démarrer <i className={`fa-solid fa-chevron-down text-[9px] transition-transform ${openDropdown === "start" ? "rotate-180" : ""}`} />
            </button>
            <div className={`absolute top-full left-0 pt-2 w-64 transition-[opacity,visibility] duration-150 group-hover/dropdown:visible group-hover/dropdown:opacity-100 group-hover/dropdown:pointer-events-auto ${openDropdown === "start" ? "visible opacity-100 pointer-events-auto" : "invisible opacity-0 pointer-events-none"}`} role="menu">
              <div className="waybill border border-ink/10 !rounded-xl !shadow-lg p-2">
                <a href="https://app.ahiyoyo.com/expedier-colis" onClick={closeMenu} className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-amber/10 transition text-ink" role="menuitem"><i className="fa-solid fa-box text-amber w-4" />Enregistrer un colis</a>
                <a href="https://app.ahiyoyo.com/nouvelle-demande" onClick={closeMenu} className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-amber/10 transition text-ink" role="menuitem"><i className="fa-solid fa-file-circle-plus text-amber w-4" />Demander un devis</a>
                <Link href="/comment-ca-marche" onClick={closeMenu} className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-amber/10 transition text-ink" role="menuitem"><i className="fa-solid fa-route text-amber w-4" />Comment ça marche</Link>
              </div>
            </div>
          </div>
          <div className="relative group/dropdown">
            <button type="button" onClick={() => toggleDropdown("activities")} className="nav-link flex items-center gap-2" aria-expanded={openDropdown === "activities"} aria-haspopup="menu">
              Mes activités <i className={`fa-solid fa-chevron-down text-[9px] transition-transform ${openDropdown === "activities" ? "rotate-180" : ""}`} />
            </button>
            <div className={`absolute top-full left-0 pt-2 w-56 transition-[opacity,visibility] duration-150 group-hover/dropdown:visible group-hover/dropdown:opacity-100 group-hover/dropdown:pointer-events-auto ${openDropdown === "activities" ? "visible opacity-100 pointer-events-auto" : "invisible opacity-0 pointer-events-none"}`} role="menu">
              <div className="waybill border border-ink/10 !rounded-xl !shadow-lg p-2">
                <a href="https://app.ahiyoyo.com/mes-devis" onClick={closeMenu} className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-amber/10 transition text-ink" role="menuitem"><i className="fa-solid fa-file-invoice text-amber w-4" />Mes devis</a>
                <a href="https://app.ahiyoyo.com/mes-commandes" onClick={closeMenu} className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-amber/10 transition text-ink" role="menuitem"><i className="fa-solid fa-cart-shopping text-amber w-4" />Mes commandes</a>
                <a href="https://app.ahiyoyo.com/mes-colis" onClick={closeMenu} className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-amber/10 transition text-ink" role="menuitem"><i className="fa-solid fa-box-open text-amber w-4" />Mes colis</a>
              </div>
            </div>
          </div>
          <div className="relative group/dropdown">
            <button type="button" onClick={() => toggleDropdown("legal")} className="nav-link flex items-center gap-2" aria-expanded={openDropdown === "legal"} aria-haspopup="menu">
              Légal <i className={`fa-solid fa-chevron-down text-[9px] transition-transform ${openDropdown === "legal" ? "rotate-180" : ""}`} />
            </button>
            <div className={`absolute top-full left-0 pt-2 w-64 transition-[opacity,visibility] duration-150 group-hover/dropdown:visible group-hover/dropdown:opacity-100 group-hover/dropdown:pointer-events-auto ${openDropdown === "legal" ? "visible opacity-100 pointer-events-auto" : "invisible opacity-0 pointer-events-none"}`} role="menu">
              <div className="waybill border border-ink/10 !rounded-xl !shadow-lg p-2">
                <Link href="/cgu" onClick={closeMenu} className="flex items-start gap-3 rounded-lg px-3 py-3 hover:bg-amber/10 transition" role="menuitem"><i className="fa-solid fa-file-contract text-amber mt-0.5" /><span><span className="block text-sm font-semibold text-ink">Conditions générales</span><span className="block text-[11px] text-slate mt-0.5">Utilisation et services</span></span></Link>
                <Link href="/confidentialite" onClick={closeMenu} className="flex items-start gap-3 rounded-lg px-3 py-3 hover:bg-amber/10 transition" role="menuitem"><i className="fa-solid fa-shield-halved text-amber mt-0.5" /><span><span className="block text-sm font-semibold text-ink">Confidentialité</span><span className="block text-[11px] text-slate mt-0.5">Protection des données</span></span></Link>
              </div>
            </div>
          </div>
        </div>
          <div className="flex items-center gap-2.5">
            <a href="https://app.ahiyoyo.com/nouvelle-demande" className="btn-primary inline-flex items-center gap-2 bg-amber text-[#111827] text-sm font-semibold px-5 py-2.5 rounded-full shadow-md shadow-amber/25 whitespace-nowrap">
              <i className="fa-solid fa-file-circle-plus" aria-hidden="true" />Demander un devis
            </a>
            <a href="https://app.ahiyoyo.com" aria-label="Mon compte Ahiyoyo" className="btn-ghost inline-flex items-center gap-2 border-[1.5px] border-ink text-ink text-sm font-semibold px-3.5 xl:px-5 py-2.5 rounded-full hover:bg-ink/5 whitespace-nowrap">
              <i className="fa-solid fa-user" aria-hidden="true" /><span className="hidden xl:inline">Mon compte</span>
            </a>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="lg:hidden border-t border-ink/10 bg-paper px-5 py-4 shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto">
          <TrackingSearch className="flex mb-3" onSubmitted={closeMenu} />
          <div className="flex flex-col text-sm font-medium text-slate">
            <div className="flex items-center justify-between py-3 border-b border-ink/8">
              <span>Apparence</span>
              <ThemeToggleButton />
            </div>
            <Link href="/suivi" className="py-3 hover:text-ink" onClick={closeMenu}>Suivi</Link>
            <Link href="/tarifs" className="py-3 hover:text-ink" onClick={closeMenu}>Adresses et tarifs</Link>
            <Link href="/blog" className="py-3 hover:text-ink" onClick={closeMenu}>Blog</Link>
            <Link href="/faq" className="py-3 hover:text-ink" onClick={closeMenu}>FAQ</Link>
            <div className="border-t border-ink/8 mt-2 pt-2">
              <p className="font-mono-tag text-[9px] text-slate px-1 py-2">DÉMARRER</p>
              <a href="https://app.ahiyoyo.com/expedier-colis" className="flex items-center gap-3 py-3 hover:text-ink" onClick={closeMenu}><i className="fa-solid fa-box text-amber w-4" />Enregistrer un colis</a>
              <a href="https://app.ahiyoyo.com/nouvelle-demande" className="flex items-center gap-3 py-3 hover:text-ink" onClick={closeMenu}><i className="fa-solid fa-file-circle-plus text-amber w-4" />Demander un devis</a>
              <Link href="/comment-ca-marche" className="flex items-center gap-3 py-3 hover:text-ink" onClick={closeMenu}><i className="fa-solid fa-route text-amber w-4" />Comment ça marche</Link>
            </div>
            <div className="border-t border-ink/8 mt-2 pt-2">
              <p className="font-mono-tag text-[9px] text-slate px-1 py-2">MES ACTIVITÉS</p>
              <a href="https://app.ahiyoyo.com/mes-devis" className="flex items-center gap-3 py-3 hover:text-ink" onClick={closeMenu}><i className="fa-solid fa-file-invoice text-amber w-4" />Mes devis</a>
              <a href="https://app.ahiyoyo.com/mes-commandes" className="flex items-center gap-3 py-3 hover:text-ink" onClick={closeMenu}><i className="fa-solid fa-cart-shopping text-amber w-4" />Mes commandes</a>
              <a href="https://app.ahiyoyo.com/mes-colis" className="flex items-center gap-3 py-3 hover:text-ink" onClick={closeMenu}><i className="fa-solid fa-box-open text-amber w-4" />Mes colis</a>
            </div>
            <div className="border-t border-ink/8 mt-2 pt-2">
              <p className="font-mono-tag text-[9px] text-slate px-1 py-2">LÉGAL</p>
              <Link href="/cgu" className="flex items-center gap-3 py-3 hover:text-ink" onClick={closeMenu}><i className="fa-solid fa-file-contract text-amber w-4" />Conditions générales</Link>
              <Link href="/confidentialite" className="flex items-center gap-3 py-3 hover:text-ink" onClick={closeMenu}><i className="fa-solid fa-shield-halved text-amber w-4" />Politique de confidentialité</Link>
            </div>
            <div className="border-t border-ink/8 mt-2 pt-2">
              <p className="font-mono-tag text-[9px] text-slate px-1 py-2">SERVICE CLIENT</p>
              <div className="grid grid-cols-2 gap-2 py-1">
                <a href={SUPPORT_PHONE_TEL} className="flex items-center justify-center gap-2 rounded-full bg-amber text-[#111827] px-4 py-3 font-semibold" onClick={closeMenu}><i className="fa-solid fa-phone-volume" />Appeler</a>
                <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-navy text-white px-4 py-3 font-semibold" onClick={closeMenu}><i className="fa-brands fa-whatsapp" />WhatsApp</a>
              </div>
              <p className="text-center text-xs text-slate pt-1">{SUPPORT_PHONE_DISPLAY} · Nous vous écoutons</p>
            </div>
            <a href="https://app.ahiyoyo.com" className="flex items-center justify-center gap-2 mt-4 bg-navy text-white rounded-full px-5 py-3 font-semibold" onClick={closeMenu}><i className="fa-solid fa-user" />Mon compte</a>
          </div>
        </div>
      )}
      </nav>
    </header>
  );
}
