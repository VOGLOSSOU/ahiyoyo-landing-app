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
      className={`flex min-w-0 items-center rounded-xl border border-ink/10 bg-paper-alt pr-1.5 transition focus-within:border-amber ${large ? "h-14 rounded-2xl" : "h-12"} ${className}`}>
      <div className="relative shrink-0 text-accent">
        <label htmlFor={`${id}-kind`} className="sr-only">Type de suivi</label>
        <select id={`${id}-kind`} value={kind} onChange={(event) => setKind(event.target.value as TrackingKind)}
          className={`h-full appearance-none bg-transparent! pl-4 pr-8 font-bold outline-none ${large ? "text-base" : "text-[15px]"} ${kind === "commande" ? "w-[136px]" : "w-[92px]"}`}>
          <option value="colis">Colis</option>
          <option value="commande">Commande</option>
        </select>
        <i className="fa-solid fa-chevron-down pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs" aria-hidden="true" />
      </div>
      <label htmlFor={`${id}-q`} className="sr-only">{kind === "commande" ? "Numéro de commande" : "Numéro de colis"}</label>
      <input id={`${id}-q`} value={query} onChange={(event) => setQuery(event.target.value)} required autoComplete="off"
        placeholder="Numéro à suivre"
        className={`h-full min-w-0 flex-1 bg-transparent! pl-1 text-ink outline-none placeholder:text-slate ${large ? "text-base" : "text-[15px]"}`} />
      <button type="submit" aria-label="Lancer le suivi" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-accent transition hover:bg-tint">
        <i className="fa-solid fa-magnifying-glass text-[17px]" aria-hidden="true" />
      </button>
    </form>
  );
}
