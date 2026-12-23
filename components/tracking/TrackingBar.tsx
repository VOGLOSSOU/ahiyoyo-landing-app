"use client";

import { FormEvent, useId, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export type TrackingKind = "colis" | "commande";

/** Same search bar as in the client app header: type selector, number field, search button. */
export default function TrackingBar({ size = "sm", className = "", onSubmitted }: { size?: "sm" | "lg"; className?: string; onSubmitted?: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const id = useId();
  const [kind, setKind] = useState<TrackingKind>("colis");
  const [query, setQuery] = useState("");

  // On the tracking page, the bar mirrors the reference being displayed
  // (state adjusted during render when the URL changes, not in an effect).
  const urlReference = pathname === "/suivi" ? params.get("q") || params.get("number") || "" : null;
  const urlKind: TrackingKind = params.get("type") === "commande" || urlReference?.toUpperCase().startsWith("CMD-") ? "commande" : "colis";
  const urlKey = urlReference === null ? null : `${urlReference}|${urlKind}`;
  const [syncedKey, setSyncedKey] = useState<string | null>(null);
  if (urlKey !== null && urlKey !== syncedKey) {
    setSyncedKey(urlKey);
    setQuery(urlReference ?? "");
    setKind(urlKind);
  }

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const reference = query.trim();
    if (!reference) return;
    router.push(`/suivi?${new URLSearchParams({ q: reference, type: kind })}`);
    onSubmitted?.();
  };

  const large = size === "lg";
  return (
    <form role="search" onSubmit={submit}
      className={`flex min-w-0 items-center gap-1 rounded-xl border border-ink/12 bg-paper-alt pr-1 transition focus-within:border-amber ${large ? "h-14 rounded-2xl shadow-sm" : "h-11"} ${className}`}>
      <div className="relative shrink-0 text-accent">
        <label htmlFor={`${id}-kind`} className="sr-only">Type de suivi</label>
        <select id={`${id}-kind`} value={kind} onChange={(event) => setKind(event.target.value as TrackingKind)}
          className={`appearance-none bg-transparent! pl-3 pr-7 font-semibold outline-none ${large ? "h-14 text-base" : "h-11 text-sm"} ${kind === "commande" ? (large ? "w-[132px]" : "w-[118px]") : (large ? "w-[88px]" : "w-[78px]")}`}>
          <option value="colis">Colis</option>
          <option value="commande">Commande</option>
        </select>
        <i className="fa-solid fa-chevron-down pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px]" aria-hidden="true" />
      </div>
      <label htmlFor={`${id}-q`} className="sr-only">{kind === "commande" ? "Numéro de commande" : "Numéro de colis"}</label>
      <input id={`${id}-q`} value={query} onChange={(event) => setQuery(event.target.value)} required autoComplete="off"
        placeholder={large ? (kind === "commande" ? "Ex : CMD-2606-0042" : "Ex : AHY-2508-7K3Q") : "Numéro à suivre"}
        className={`min-w-0 flex-1 bg-transparent! text-ink outline-none placeholder:text-slate ${large ? "text-base" : "text-sm"}`} />
      <button type="submit" aria-label="Lancer le suivi"
        className={`grid shrink-0 place-items-center rounded-lg text-accent transition hover:bg-tint ${large ? "h-11 w-11 bg-amber text-[#111827]! hover:bg-amber hover:brightness-105" : "h-9 w-9"}`}>
        <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
      </button>
    </form>
  );
}
