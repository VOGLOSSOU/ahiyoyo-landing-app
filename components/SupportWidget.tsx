"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SUPPORT_PHONE_DISPLAY, SUPPORT_PHONE_TEL, whatsappUrl } from "@/lib/contact";

export default function SupportWidget() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnOutside = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-40 flex flex-col items-end gap-3">
      {open && (
        <div id="support-panel" role="dialog" aria-label="Service client Ahiyoyo" className="support-panel-in waybill border border-ink/10 !rounded-2xl w-[min(20rem,calc(100vw-2.5rem))] p-5">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <p className="font-mono-tag text-[10px] uppercase text-slate mb-1.5 flex items-center gap-2">
                <span className="relative flex w-2 h-2"><span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-60" /><span className="relative w-2 h-2 rounded-full bg-emerald-500" /></span>
                Service client
              </p>
              <p className="font-display font-bold text-lg leading-tight">On vous écoute 👋</p>
              <p className="text-sm text-slate mt-1.5 leading-relaxed">Une question sur un envoi, un devis ou une commande ? Écrivez-nous ou appelez-nous.</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="w-8 h-8 -mr-1 -mt-1 rounded-full hover:bg-ink/5 text-slate flex items-center justify-center flex-shrink-0" aria-label="Fermer">
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-2">
            <a href={whatsappUrl("Bonjour Ahiyoyo, j’ai une question.")} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl bg-[#25D366] text-white px-4 py-3 font-semibold text-sm transition hover:brightness-105">
              <i className="fa-brands fa-whatsapp text-xl" aria-hidden="true" />
              <span className="flex-1">Discuter sur WhatsApp</span>
              <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
            </a>
            <a href={SUPPORT_PHONE_TEL} className="flex items-center gap-3 rounded-xl bg-amber text-[#111827] px-4 py-3 font-semibold text-sm transition hover:brightness-105">
              <i className="fa-solid fa-phone-volume text-base" aria-hidden="true" />
              <span className="flex-1">Appeler le {SUPPORT_PHONE_DISPLAY}</span>
              <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
            </a>
            <Link href="/faq" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl border border-ink/12 px-4 py-3 font-semibold text-sm text-ink transition hover:bg-ink/5">
              <i className="fa-solid fa-circle-question text-amber text-base" aria-hidden="true" />
              <span className="flex-1">Consulter la FAQ</span>
              <i className="fa-solid fa-arrow-right text-xs text-slate" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="support-panel"
        aria-label={open ? "Fermer le service client" : "Contacter le service client"}
        className="support-fab relative w-14 h-14 rounded-full bg-amber text-[#111827] flex items-center justify-center shadow-xl shadow-black/20 transition-transform hover:-translate-y-0.5"
      >
        <i className={`fa-solid ${open ? "fa-xmark" : "fa-headset"} text-xl`} aria-hidden="true" />
      </button>
    </div>
  );
}
