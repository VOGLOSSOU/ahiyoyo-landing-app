"use client";

import Link from "next/link";
import Image from "next/image";
import { Suspense, useEffect, useRef, useState } from "react";
import { useTheme } from "@/app/theme-provider";
import { SUPPORT_PHONE_DISPLAY, SUPPORT_PHONE_TEL, whatsappUrl } from "@/lib/contact";
import { MARKET_URL } from "@/lib/ecosystem";
import TrackingBar from "@/components/tracking/TrackingBar";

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

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"start" | "activities" | null>(null);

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

  const toggleDropdown = (dropdown: "start" | "activities") => {
    setOpenDropdown((current) => current === dropdown ? null : dropdown);
  };

  return (
    <header ref={navRef} className="fixed top-0 left-0 right-0 z-50">
      <nav className="bg-paper/90 backdrop-blur-sm" style={{ boxShadow: "0 1px 0 rgba(20,22,31,.08)" }}>
      <div className="max-w-[90rem] mx-auto px-5 md:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center" onClick={closeMenu}>
          <Image src="/ahiyoyo.png" alt="Ahiyoyo" width={512} height={167} priority className="h-8 w-auto" />
        </Link>

        <Suspense fallback={<div className="hidden xl:block flex-1 min-w-[200px] max-w-[320px]" />}>
          <TrackingBar className="hidden xl:flex flex-1 min-w-[200px] max-w-[320px]" />
        </Suspense>

        <div className="hidden lg:flex items-center gap-3 xl:gap-5 text-sm font-medium text-slate whitespace-nowrap">
          <Link href="/suivi" className="xl:hidden hover:text-ink transition-colors">Suivi</Link>
          <Link href="/tarifs" className="hover:text-ink transition-colors">Expédier</Link>
          <a href={MARKET_URL} className="group inline-flex items-center gap-1.5 hover:text-ink transition-colors">
            Marketplace
            <span className="xl:hidden w-1.5 h-1.5 rounded-full bg-amber" aria-hidden="true" />
            <span className="hidden xl:inline rounded-full bg-amber text-[#111827] text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 leading-none transition-transform group-hover:-rotate-6">Nouveau</span>
          </a>
          <Link href="/blog" className="hover:text-ink transition-colors">Blog</Link>
          <Link href="/faq" className="hover:text-ink transition-colors">FAQ</Link>
          <div className="relative group/dropdown">
            <button type="button" onClick={() => toggleDropdown("start")} className="flex items-center gap-2 hover:text-ink transition-colors" aria-expanded={openDropdown === "start"} aria-haspopup="menu">
              Démarrer <i className={`fa-solid fa-chevron-down text-[9px] transition-transform ${openDropdown === "start" ? "rotate-180" : ""}`} />
            </button>
            <div className={`absolute top-full left-0 pt-4 w-64 transition-[opacity,visibility] duration-150 group-hover/dropdown:visible group-hover/dropdown:opacity-100 group-hover/dropdown:pointer-events-auto ${openDropdown === "start" ? "visible opacity-100 pointer-events-auto" : "invisible opacity-0 pointer-events-none"}`} role="menu">
              <div className="waybill border border-ink/10 !rounded-xl !shadow-lg p-2">
                <a href="https://app.ahiyoyo.com/expedier-colis" onClick={closeMenu} className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-amber/10 transition text-ink" role="menuitem"><i className="fa-solid fa-box text-amber w-4" />Enregistrer un colis</a>
                <a href="https://app.ahiyoyo.com/nouvelle-demande" onClick={closeMenu} className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-amber/10 transition text-ink" role="menuitem"><i className="fa-solid fa-file-circle-plus text-amber w-4" />Demander un devis</a>
                <Link href="/comment-ca-marche" onClick={closeMenu} className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-amber/10 transition text-ink" role="menuitem"><i className="fa-solid fa-route text-amber w-4" />Comment ça marche</Link>
              </div>
            </div>
          </div>
          <div className="relative group/dropdown">
            <button type="button" onClick={() => toggleDropdown("activities")} className="flex items-center gap-2 hover:text-ink transition-colors" aria-expanded={openDropdown === "activities"} aria-haspopup="menu">
              Mes activités <i className={`fa-solid fa-chevron-down text-[9px] transition-transform ${openDropdown === "activities" ? "rotate-180" : ""}`} />
            </button>
            <div className={`absolute top-full right-0 pt-4 w-56 transition-[opacity,visibility] duration-150 group-hover/dropdown:visible group-hover/dropdown:opacity-100 group-hover/dropdown:pointer-events-auto ${openDropdown === "activities" ? "visible opacity-100 pointer-events-auto" : "invisible opacity-0 pointer-events-none"}`} role="menu">
              <div className="waybill border border-ink/10 !rounded-xl !shadow-lg p-2">
                <a href="https://app.ahiyoyo.com/mes-devis" onClick={closeMenu} className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-amber/10 transition text-ink" role="menuitem"><i className="fa-solid fa-file-invoice text-amber w-4" />Mes devis</a>
                <a href="https://app.ahiyoyo.com/mes-commandes" onClick={closeMenu} className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-amber/10 transition text-ink" role="menuitem"><i className="fa-solid fa-cart-shopping text-amber w-4" />Mes commandes</a>
                <a href="https://app.ahiyoyo.com/mes-colis" onClick={closeMenu} className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-amber/10 transition text-ink" role="menuitem"><i className="fa-solid fa-box-open text-amber w-4" />Mes colis</a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a href={SUPPORT_PHONE_TEL} className="group hidden lg:flex items-center gap-2.5 mr-1 xl:mr-3" aria-label={`Appeler le service client au ${SUPPORT_PHONE_DISPLAY}`}>
            <span className="w-10 h-10 rounded-full bg-amber text-[#111827] flex items-center justify-center shadow-md shadow-amber/30 transition-transform group-hover:-translate-y-0.5">
              <i className="fa-solid fa-phone-volume text-sm" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block font-display font-bold text-sm text-ink whitespace-nowrap">{SUPPORT_PHONE_DISPLAY}</span>
              <span className="block text-[11px] text-slate whitespace-nowrap">Nous vous écoutons</span>
            </span>
          </a>
          <ThemeToggleButton className="hidden sm:flex" />
          <a href="https://app.ahiyoyo.com" aria-label="Mon compte Ahiyoyo" className="btn-primary bg-navy text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 md:px-5 py-2.5 rounded-full whitespace-nowrap">
            <i className="fa-solid fa-user sm:mr-2 lg:mr-0" /><span className="hidden sm:inline lg:hidden">Mon compte</span>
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

      {menuOpen && (
        <div id="mobile-menu" className="lg:hidden border-t border-ink/10 bg-paper px-5 py-4 shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto">
          <Suspense fallback={null}>
            <TrackingBar className="mb-2" onSubmitted={closeMenu} />
          </Suspense>
          <div className="flex flex-col text-sm font-medium text-slate">
            <div className="flex items-center justify-between py-3 border-b border-ink/8">
              <span>Apparence</span>
              <ThemeToggleButton />
            </div>
            <Link href="/suivi" className="py-3 hover:text-ink" onClick={closeMenu}>Suivi</Link>
            <Link href="/tarifs" className="py-3 hover:text-ink" onClick={closeMenu}>Expédier</Link>
            <a href={MARKET_URL} className="py-3 hover:text-ink inline-flex items-center gap-2" onClick={closeMenu}>
              Marketplace
              <span className="rounded-full bg-amber text-[#111827] text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 leading-none">Nouveau</span>
            </a>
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
