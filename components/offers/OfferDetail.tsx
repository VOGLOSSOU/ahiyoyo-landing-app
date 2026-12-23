"use client";

import Link from "next/link";
import { useState } from "react";
import { copyText } from "@/lib/clipboard";
import {
  PAYMENT_DEADLINES, PAYMENT_METHODS, capacity, currentPrice, fillPercent, formatAmount, formatLongDate, minimumQuantity,
  remainingQuantity, shareOffer, shortTitle, signupUrl, tierPrice, unitLabel, type OfferEntry,
} from "@/lib/groupageOffers";

const panel = "rounded-2xl border border-ink/10 bg-paper-alt";

function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  const copy = async () => {
    try { await copyText(text); setState("done"); } catch { setState("error"); }
    window.setTimeout(() => setState("idle"), 2200);
  };
  return (
    <button type="button" onClick={() => void copy()} className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline">
      <i className={`fa-solid ${state === "done" ? "fa-check" : "fa-copy"}`} aria-hidden="true" />
      <span role="status">{state === "done" ? "Copié !" : state === "error" ? "Copie impossible" : label}</span>
    </button>
  );
}

function Collapsible({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  return (
    <details className={`${panel} group`} open={defaultOpen}>
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-5 font-display font-semibold [&::-webkit-details-marker]:hidden">
        {title}
        <i className="fa-solid fa-chevron-down text-xs text-slate transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="border-t border-ink/8 px-5 py-4 text-sm leading-relaxed">{children}</div>
    </details>
  );
}

function InfoTable({ entry }: { entry: OfferEntry }) {
  const { kind, offer } = entry;
  const unit = unitLabel(kind);
  const free = remainingQuantity(entry);
  const total = capacity(entry);
  const minimum = minimumQuantity(entry);
  const tiers = offer.paliersTarifaires ?? [];
  const singleTier = tiers.length === 1 ? tierPrice(entry, tiers[0]) : null;
  const rows: Array<{ label: string; value: string | null; alert?: boolean }> = [
    { label: "Ouverture", value: kind === "maritime" ? formatLongDate(offer.dateOuverture) : null },
    { label: "Déposez avant le", value: formatLongDate(offer.dateClotureCible) ?? "À confirmer", alert: true },
    { label: "Départ estimé", value: formatLongDate(offer.dateDepartEstimee) ?? "À confirmer" },
    { label: "Transport", value: typeof offer.delaiJours === "number" && offer.delaiJours > 0 ? `Environ ${offer.delaiJours} jour${offer.delaiJours > 1 ? "s" : ""} après le départ` : null },
    { label: "Place libre", value: kind === "air" && free !== null ? `${formatAmount(free)} ${unit}${total ? ` sur ${formatAmount(total)}` : ""}` : null },
    { label: "Paliers de prix", value: singleTier !== null ? `${tiers[0].pourcentageMin} à ${tiers[0].pourcentageMax} % : ${formatAmount(singleTier)} FCFA` : null },
    { label: "Minimum", value: minimum !== null ? `${formatAmount(minimum)} ${unit}` : null },
  ];
  return (
    <dl className={`${panel} divide-y divide-ink/8 overflow-hidden text-sm`}>
      {rows.filter((row) => row.value).map((row) => (
        <div key={row.label} className={`flex items-center justify-between gap-4 px-5 py-3.5 ${row.alert ? "text-[#c2410c] dark:text-postal" : ""}`}>
          <dt className={row.alert ? "" : "text-slate"}>{row.label}</dt>
          <dd className="text-right font-semibold">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function FillGauge({ entry }: { entry: OfferEntry }) {
  const percent = fillPercent(entry);
  const free = remainingQuantity(entry);
  const total = capacity(entry);
  if (percent === null) return null;
  return (
    <section className={`${panel} p-5`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-semibold">{percent.toLocaleString("fr-FR", { maximumFractionDigits: 1 })} % rempli</span>
        {free !== null && total !== null && <span className="text-slate">{formatAmount(free)} {unitLabel(entry.kind)} libres sur {formatAmount(total)}</span>}
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-ink/10">
        <div className="h-full rounded-full bg-amber transition-[width] duration-700" style={{ width: `${Math.max(percent, 1.5)}%` }} />
      </div>
    </section>
  );
}

function PriceTiers({ entry }: { entry: OfferEntry }) {
  const tiers = [...(entry.offer.paliersTarifaires ?? [])].sort((a, b) => a.pourcentageMin - b.pourcentageMin);
  const prices = tiers.map((tier) => tierPrice(entry, tier));
  if (tiers.length < 2 || prices.some((price) => price === null)) return null;
  const percent = fillPercent(entry) ?? 0;
  const max = Math.max(...(prices as number[]));
  const min = Math.min(...(prices as number[]));
  return (
    <section className={`${panel} p-5`}>
      <h2 className="font-display font-semibold">Réservez tôt, payez moins</h2>
      <p className="mt-1 text-xs text-slate">Le prix monte quand {entry.kind === "maritime" ? "le conteneur" : "l’avion"} se remplit.</p>
      <div className="mt-5 flex items-end gap-2" role="list">
        {tiers.map((tier, index) => {
          const price = prices[index] as number;
          const current = percent >= tier.pourcentageMin && (percent < tier.pourcentageMax || index === tiers.length - 1);
          const height = max === min ? 40 : 18 + ((price - min) / (max - min)) * 44;
          return (
            <div key={tier.id ?? index} role="listitem" className="flex flex-1 flex-col items-center gap-1.5">
              <span className={`text-[11px] ${current ? "font-bold text-accent" : "text-slate"}`}>{formatAmount(price)}</span>
              <span className={`w-full rounded-md ${current ? "bg-amber" : "bg-ink/10"}`} style={{ height }} aria-hidden="true" />
              <span className={`text-[11px] ${current ? "font-bold text-accent" : "text-slate"}`}>{tier.pourcentageMin} %</span>
              <span className="sr-only">{`De ${tier.pourcentageMin} à ${tier.pourcentageMax} % de remplissage : ${formatAmount(price)} FCFA${current ? " (palier actuel)" : ""}`}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Estimator({ entry }: { entry: OfferEntry }) {
  const price = currentPrice(entry);
  const minimum = minimumQuantity(entry);
  const free = remainingQuantity(entry);
  const unit = unitLabel(entry.kind);
  const open = entry.offer.statut === "OUVERT";
  const [quantity, setQuantity] = useState(String(minimum && minimum > 1 ? minimum : entry.kind === "maritime" ? 1 : 5));
  const [promoOpen, setPromoOpen] = useState(false);
  const [promo, setPromo] = useState("");
  const value = Number(quantity.replace(",", "."));
  const error = !Number.isFinite(value) || value <= 0 ? "Saisissez une quantité positive."
    : entry.kind === "maritime" && minimum !== null && value < minimum ? `Minimum : ${formatAmount(minimum)} ${unit}.`
    : free !== null && value > free ? "C’est plus que la place encore libre." : "";
  const billed = entry.kind === "air" && minimum !== null ? Math.max(value, minimum) : value;
  const estimate = price !== null && !error ? Math.round(billed * price) : null;

  return (
    <section className={`${panel} p-5`}>
      <p className="text-xs text-slate">Tarif actuel</p>
      <p className="mt-1 font-display text-2xl font-bold">
        {price !== null ? `${formatAmount(price)} FCFA` : "Tarif à consulter"} {price !== null && <span className="text-sm font-normal text-slate">par {unit}</span>}
      </p>
      <label className="mt-4 block text-sm font-semibold">
        {entry.kind === "maritime" ? "Votre volume" : "Votre poids"}
        <span className="mt-1.5 flex h-12 items-center rounded-xl border border-ink/12 bg-paper px-3 focus-within:border-amber">
          <input inputMode="decimal" value={quantity} onChange={(event) => setQuantity(event.target.value)} aria-invalid={!!error}
            className="min-w-0 flex-1 bg-transparent! text-base font-medium outline-none" />
          <span className="text-sm text-slate">{unit}</span>
        </span>
      </label>
      {error && <p className="mt-2 text-xs text-postal" role="alert">{error}</p>}
      <button type="button" onClick={() => setPromoOpen((v) => !v)} aria-expanded={promoOpen} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
        J’ai un code promo <i className={`fa-solid fa-chevron-down text-[10px] transition-transform ${promoOpen ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {promoOpen && (
        <input value={promo} onChange={(event) => setPromo(event.target.value)} placeholder="Code promo" aria-label="Code promo"
          className="mt-2 h-11 w-full rounded-xl border border-ink/12 bg-paper! px-3 text-sm uppercase outline-none focus:border-amber" />
      )}
      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-sm text-slate">Estimation</span>
        <span className="font-display text-xl font-bold">{estimate !== null ? `${formatAmount(estimate)} FCFA` : "-"}</span>
      </div>
      {open ? (
        <a href={signupUrl(entry, error ? undefined : value, promo)} className="btn-primary mt-4 flex min-h-12 items-center justify-center rounded-xl bg-amber px-4 text-sm font-bold text-[#111827]">
          Réserver ma place
        </a>
      ) : (
        <p className="mt-4 rounded-xl bg-ink/5 p-3 text-center text-sm font-semibold text-slate">Cette offre n’accepte plus de réservations.</p>
      )}
      <p className="mt-3 text-xs text-slate">
        {entry.kind === "maritime" ? "Notre équipe confirme votre place dans le conteneur." : "Estimation indicative au tarif actuel."} La réservation se termine dans votre espace Ahiyoyo.
      </p>
    </section>
  );
}

function Share({ entry }: { entry: OfferEntry }) {
  const text = shareOffer(entry);
  return (
    <details className="group">
      <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 py-2 text-sm font-semibold text-accent [&::-webkit-details-marker]:hidden">
        Partager cette offre <i className="fa-solid fa-chevron-down text-[10px] transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="mt-2 flex flex-wrap gap-2">
        <a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-ink/12 px-4 text-sm font-semibold hover:bg-tint">
          <i className="fa-brands fa-whatsapp text-accent" aria-hidden="true" />WhatsApp
        </a>
        <span className="inline-flex min-h-11 items-center rounded-xl border border-ink/12 px-4"><CopyButton text={text} label="Copier le texte de l’offre" /></span>
      </div>
    </details>
  );
}

export default function OfferDetail({ entry }: { entry: OfferEntry }) {
  const { offer } = entry;
  const c = offer.corridor;
  const terms = offer.conditionsPaiement;
  const open = offer.statut === "OUVERT";
  return (
    <div className="mx-auto max-w-6xl px-5 md:px-6 py-8 md:py-12">
      <Link href="/tarifs" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
        <i className="fa-solid fa-arrow-left text-xs" aria-hidden="true" />Offres
      </Link>

      <header className="mt-5 mb-7 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-display text-3xl font-bold md:text-4xl">{shortTitle(entry)}</h1>
          <p className="mt-1.5 text-slate">
            {c?.villeDepart}, {c?.paysDepart} → {c?.villeDestination}, {c?.paysDestination}.{offer.reference && <> Offre <span className="font-mono-tag text-xs">{offer.reference}</span></>}
          </p>
        </div>
        <span className={`rounded-md px-2.5 py-1 font-mono-tag text-[10px] font-bold uppercase ${open ? "bg-tint text-accent" : "bg-ink/8 text-slate"}`}>{open ? "Ouvert" : "Fermé"}</span>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(300px,1fr)]">
        <div className="min-w-0 space-y-4">
          <InfoTable entry={entry} />
          {(entry.offer.paliersTarifaires?.length ?? 0) > 1 ? <PriceTiers entry={entry} /> : <FillGauge entry={entry} />}
          <Collapsible title="Adresse de dépôt">
            {offer.adresseDepot?.trim() ? (
              <div className="space-y-4">
                <div>
                  <div className="mb-1.5 flex items-center justify-between gap-3">
                    <p className="font-mono-tag text-[10px] uppercase text-slate">Adresse à transmettre à votre fournisseur</p>
                    <CopyButton text={offer.adresseDepot} label="Copier l’adresse" />
                  </div>
                  <p className="whitespace-pre-wrap rounded-xl bg-paper p-4 [overflow-wrap:anywhere]">{offer.adresseDepot}</p>
                </div>
                {offer.instructionsDepot?.trim() && (
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-3">
                      <p className="font-mono-tag text-[10px] uppercase text-slate">Instructions</p>
                      <CopyButton text={offer.instructionsDepot} label="Copier les instructions" />
                    </div>
                    <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{offer.instructionsDepot}</p>
                  </div>
                )}
                <p className="text-xs text-slate">Le marquage personnalisé (votre nom et votre téléphone) s’affiche dans votre espace Ahiyoyo après connexion.</p>
              </div>
            ) : <p className="text-slate">Adresse de dépôt non renseignée. Contactez l’équipe avant tout envoi.</p>}
          </Collapsible>
          <Collapsible title="Conditions">
            {offer.conditions?.trim() && <p className="whitespace-pre-wrap">{offer.conditions}</p>}
            {terms && (
              <div className={`${offer.conditions?.trim() ? "mt-4 border-t border-ink/8 pt-4" : ""} grid gap-3 sm:grid-cols-3`}>
                <p><span className="block text-xs text-slate">Acompte</span><b>{terms.acomptePourcentage} %</b></p>
                <p><span className="block text-xs text-slate">Solde</span><b>{PAYMENT_DEADLINES[terms.echeanceSolde] ?? terms.echeanceSolde}</b></p>
                <p><span className="block text-xs text-slate">Paiement</span><b>{terms.moyensAcceptes.map((m) => PAYMENT_METHODS[m] ?? m).join(", ")}</b></p>
              </div>
            )}
            {!offer.conditions?.trim() && !terms && <p className="text-slate">Aucune condition particulière pour cette offre.</p>}
          </Collapsible>
        </div>

        <aside className="min-w-0 space-y-2 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
          <Estimator entry={entry} />
          <Share entry={entry} />
        </aside>
      </div>
    </div>
  );
}
