"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { APPLICATION_URL, currentPrice, dateTile, formatAmount, formatShortDate, offerPath, shortTitle, unitLabel, type OfferEntry, type OfferKind } from "@/lib/groupageOffers";

type Mode = "all" | OfferKind;
const MODES: Array<[Mode, string]> = [["all", "Tous"], ["air", "Avion"], ["maritime", "Bateau"]];

const FROM: Record<string, string> = { Chine: "De la Chine", France: "De la France", Togo: "Du Togo", "Bénin": "Du Bénin", "Côte d’Ivoire": "De la Côte d’Ivoire", "Côte d'Ivoire": "De la Côte d’Ivoire" };
const fromCountry = (country: string) => FROM[country] ?? `Depuis ${country}`;

function routeSummary(entries: OfferEntry[]) {
  const routes = new Set(entries.map(({ offer }) => offer.corridor?.paysDepart && offer.corridor.villeDestination ? `${offer.corridor.paysDepart}|${offer.corridor.villeDestination}` : ""));
  if (routes.size !== 1) return "Consultez les prochains départs et les tarifs par trajet.";
  const [country, city] = [...routes][0].split("|");
  return country ? `${fromCountry(country)} vers ${city}` : "Consultez les prochains départs et les tarifs par trajet.";
}

const selectClass = "mt-1.5 block h-11 w-full min-w-0 rounded-xl border border-ink/12 bg-paper px-3 text-sm text-ink";

function OfferRow({ entry }: { entry: OfferEntry }) {
  const tile = dateTile(entry.offer.dateDepartEstimee);
  const deadline = formatShortDate(entry.offer.dateClotureCible);
  const price = currentPrice(entry);
  // The whole row opens the offer: dates, deposit address, conditions and price estimate.
  return (
    <Link href={offerPath(entry)} aria-label={`Voir l’offre : ${shortTitle(entry)}`}
      className="group -mx-2 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl px-2 py-4 transition hover:bg-ink/[.04] focus-visible:outline-2 focus-visible:outline-amber sm:-mx-3 sm:flex-nowrap sm:px-3">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-tint text-accent" title={tile ? "Départ estimé" : "Départ à confirmer"}>
        {tile ? (
          <span className="text-center leading-none">
            <b className="block font-display text-lg">{tile.day}</b>
            <span className="text-[11px]">{tile.month}</span>
          </span>
        ) : <i className={`fa-solid ${entry.kind === "maritime" ? "fa-ship" : "fa-plane"}`} aria-hidden="true" />}
      </span>
      <span className="min-w-0 flex-1">
        <strong className="block font-display text-base leading-snug transition-colors group-hover:text-accent sm:text-lg">{shortTitle(entry)}</strong>
        <span className="block text-sm text-slate">{deadline ? `Dépôt avant le ${deadline}` : "Dépôt à confirmer"}</span>
      </span>
      <span className="shrink-0 text-right">
        {price !== null ? (
          <>
            <b className="block font-display text-lg">{formatAmount(price)}</b>
            <span className="block text-sm text-slate">FCFA par {unitLabel(entry.kind)}</span>
          </>
        ) : <span className="text-sm text-slate">Tarif à consulter</span>}
      </span>
      <span className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-ink/15 px-5 py-3 text-sm font-semibold text-ink transition group-hover:border-amber group-hover:bg-amber group-hover:text-[#111827] sm:w-auto">
        Voir l’offre <i className="fa-solid fa-arrow-right text-xs transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

export default function OffersBoard({ entries, errors }: { entries: OfferEntry[]; errors: string[] }) {
  const [mode, setMode] = useState<Mode>("all");
  const [open, setOpen] = useState(false);
  const [from, setFrom] = useState("all");
  const [to, setTo] = useState("all");
  const [sort, setSort] = useState<"departure" | "recent">("departure");

  const countries = (key: "paysDepart" | "paysDestination") =>
    [...new Set(entries.map(({ offer }) => offer.corridor?.[key]).filter((value): value is string => !!value))].sort((a, b) => a.localeCompare(b, "fr"));

  const visible = useMemo(() => entries
    .filter((entry) => mode === "all" || entry.kind === mode)
    .filter(({ offer }) => from === "all" || offer.corridor?.paysDepart === from)
    .filter(({ offer }) => to === "all" || offer.corridor?.paysDestination === to)
    .sort((a, b) => sort === "recent"
      ? new Date(b.offer.dateOuverture ?? 0).getTime() - new Date(a.offer.dateOuverture ?? 0).getTime()
      : new Date(a.offer.dateDepartEstimee ?? "9999").getTime() - new Date(b.offer.dateDepartEstimee ?? "9999").getTime()),
  [entries, mode, from, to, sort]);

  const filtered = from !== "all" || to !== "all" || sort !== "departure";

  return (
    <div className="mx-auto max-w-6xl px-5 md:px-6 py-10 md:py-14">
      <header className="mb-7">
        <h1 className="font-display text-3xl font-bold md:text-4xl">Départs et tarifs</h1>
        <p className="mt-2 text-slate md:text-lg">{routeSummary(entries)}</p>
      </header>

      <section aria-label="Filtres" className="mb-5 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {MODES.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={mode === key} onClick={() => setMode(key)}
              className="min-h-11 rounded-full border border-ink/12 px-5 text-sm font-semibold text-ink transition aria-pressed:border-amber aria-pressed:bg-amber aria-pressed:text-[#111827] hover:border-amber">
              {label}
            </button>
          ))}
          <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open}
            className="ml-auto inline-flex min-h-11 items-center gap-2 px-1 text-sm font-semibold text-accent">
            Filtrer {filtered && <span className="h-2 w-2 rounded-full bg-amber" aria-hidden="true" />}
            <i className={`fa-solid fa-chevron-down text-[10px] transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
        </div>
        {open && (
          <div className="grid items-end gap-3 rounded-2xl border border-ink/8 bg-paper-alt p-4 text-sm font-semibold sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto]">
            <label className="min-w-0">Pays de départ
              <select className={selectClass} value={from} onChange={(event) => setFrom(event.target.value)}>
                <option value="all">Tous les départs</option>
                {countries("paysDepart").map((country) => <option key={country}>{country}</option>)}
              </select>
            </label>
            <label className="min-w-0">Pays d’arrivée
              <select className={selectClass} value={to} onChange={(event) => setTo(event.target.value)}>
                <option value="all">Toutes les arrivées</option>
                {countries("paysDestination").map((country) => <option key={country}>{country}</option>)}
              </select>
            </label>
            <label className="min-w-0">Trier les offres
              <select className={selectClass} value={sort} onChange={(event) => setSort(event.target.value as "departure" | "recent")}>
                <option value="departure">Prochains départs</option>
                <option value="recent">Plus récentes</option>
              </select>
            </label>
            <button type="button" className="min-h-11 px-2 text-accent underline" onClick={() => { setFrom("all"); setTo("all"); setSort("departure"); }}>
              Réinitialiser
            </button>
          </div>
        )}
      </section>

      {errors.length > 0 && (
        <div role="alert" className="mb-5 rounded-2xl border border-postal/25 bg-postal/10 p-4 text-sm text-ink">
          <i className="fa-solid fa-circle-exclamation mr-2 text-postal" aria-hidden="true" />{errors.join(" ")} Actualisez la page dans quelques instants.
        </div>
      )}

      {visible.length > 0 && (
        <p className="mb-3 flex items-center gap-2 text-sm text-slate">
          <i className="fa-regular fa-hand-pointer text-accent" aria-hidden="true" />
          Cliquez sur une offre pour voir l’adresse de dépôt, les conditions et estimer votre prix.
        </p>
      )}
      {visible.length > 0 ? (
        <div className="divide-y divide-ink/8 rounded-[1.6rem] border border-ink/10 bg-paper-alt px-4 sm:px-6">
          {visible.map((entry) => <OfferRow key={`${entry.kind}-${entry.offer.id}`} entry={entry} />)}
        </div>
      ) : errors.length === 0 && (
        <section className="rounded-[1.6rem] border border-ink/10 bg-paper-alt p-8 text-center sm:p-12">
          <h2 className="font-display text-lg font-semibold">
            {filtered ? "Aucune offre ne correspond à ces filtres" : mode === "all" ? "Aucune offre ouverte pour le moment" : `Aucune offre ${mode === "maritime" ? "en bateau" : "en avion"} ouverte pour le moment`}
          </h2>
          <p className="mt-2 text-sm text-slate">De nouveaux départs ouvrent régulièrement. Revenez bientôt ou contactez-nous.</p>
        </section>
      )}

      <p className="mt-8">
        <a href={`${APPLICATION_URL}/mes-demandes-expedition`} className="font-semibold text-accent hover:underline">Autre trajet ? Faire une demande</a>
      </p>
    </div>
  );
}
