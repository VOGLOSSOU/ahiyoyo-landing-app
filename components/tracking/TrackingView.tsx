"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import TrackingBar from "./TrackingBar";
import { API_URL } from "@/lib/apiUrl";
import { APPLICATION_URL } from "@/lib/groupageOffers";
import { whatsappUrl } from "@/lib/contact";

type Row = Record<string, unknown>;
type History = { statut?: string; status?: string; commentaire?: string | null; fichierUrl?: string | null; fichierNom?: string | null; date?: string; createdAt?: string };
type Article = { id?: string | number; description?: string; quantity?: number; unitPrice?: number; totalPrice?: number; currency?: string; imageUrl?: string | null };
type Result = { kind: "colis" | "commande"; data: Row };

// ---- Parcel steps, same as the client app ----
const PARCEL_STEPS = [
  "En attente de réception au cargo", "Reçu au cargo", "Envoi en cours", "Arrivé à destination",
  "Dédouanement en cours", "En attente de retrait", "Livré",
];
const PARCEL_STATUS: Record<string, string> = {
  "En attente de confirmation": PARCEL_STEPS[0], [PARCEL_STEPS[0]]: PARCEL_STEPS[0], EN_ATTENTE_CONFIRMATION: PARCEL_STEPS[0],
  RECU_AU_CARGO: "Reçu au cargo", ENVOI_EN_COURS: "Envoi en cours", EN_TRANSIT: "Envoi en cours",
  ARRIVE_A_DESTINATION: "Arrivé à destination", DEDOUANEMENT_EN_COURS: "Dédouanement en cours",
  EN_ATTENTE_RETRAIT: "En attente de retrait", RETRAIT_EFFECTUE: "Livré", LIVRE: "Livré", ANNULE: "Annulé", ABANDONNE: "Abandonné",
};

// ---- Order steps, same as the client app ----
const ORDER_STEPS: Array<[string, string]> = [
  ["EN_ATTENTE_VALIDATION", "En attente de validation"], ["EN_ATTENTE_PAIEMENT", "En attente de paiement"],
  ["COMMANDE_EN_COURS", "Commande en cours de traitement"], ["ENVOYEE_AU_CARGO", "Envoyée au cargo"],
  ["RECUE_AU_CARGO", "Reçue au cargo"], ["ENVOI_EN_COURS", "Envoi en cours vers vous"],
  ["FORMALITES_EN_COURS", "Formalités douanières en cours"], ["DISPONIBLE_ENTREPOT", "Disponible en entrepôt, prête pour retrait"],
];
const ORDER_LABELS = Object.fromEntries(ORDER_STEPS);

const panel = "rounded-2xl border border-ink/10 bg-paper-alt p-5";
const str = (value: unknown) => (value === null || value === undefined || value === "" ? null : String(value));
const numberOf = (...values: unknown[]) => { for (const v of values) { if (v === null || v === undefined || v === "") continue; const n = Number(v); if (Number.isFinite(n)) return n; } return null; };
const fcfa = (value: number | null) => value === null ? "-" : `${value.toLocaleString("fr-FR", { maximumFractionDigits: 0 })} FCFA`;
const money = (value: number | undefined, currency = "XOF") => value === undefined || !Number.isFinite(Number(value)) ? "-" : `${Number(value).toLocaleString("fr-FR", { maximumFractionDigits: 2 })} ${currency === "XOF" ? "FCFA" : currency}`;
function day(value?: string | null, withYear = false) {
  if (!value) return null;
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return null;
  return date.toLocaleDateString("fr-FR", { day: "numeric", month: "long", ...(withYear ? { year: "numeric" } : {}) }).replace(/^1 /, "1er ");
}
function dateTime(value?: string | null) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" }).format(date) : null;
}
const fileUrl = (path?: string | null) => !path ? null : /^https?:\/\//i.test(path) ? path : `${API_URL}${path.startsWith("/") ? path : `/${path}`}`;
const modeLabel = (mode: unknown) => ({ bateau: "Bateau", avion: "Avion", express: "Express" } as Record<string, string>)[String(mode)] ?? "Terrestre";

function Collapsible({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details className="group rounded-2xl border border-ink/10 bg-paper-alt" open={open}>
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-5 font-display font-semibold [&::-webkit-details-marker]:hidden">
        {title}<i className="fa-solid fa-chevron-down text-xs text-slate transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="border-t border-ink/8 px-5 py-4 text-sm">{children}</div>
    </details>
  );
}

/** Vertical progress: amber checks for reached steps, the current one labelled. */
function Milestones({ items }: { items: Array<{ title: string; note?: string | null; reached: boolean; current: boolean }> }) {
  return (
    <ol>
      {items.map((item, index) => (
        <li key={item.title} className="flex gap-3" aria-current={item.current ? "step" : undefined}>
          <div className="flex flex-col items-center">
            <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${item.reached ? "bg-amber text-[#111827]" : "border-2 border-ink/25"}`}>
              {item.reached && <i className="fa-solid fa-check text-[10px]" aria-hidden="true" />}
            </span>
            {index < items.length - 1 && <span className={`w-0.5 flex-1 ${item.reached && !item.current ? "bg-amber" : "bg-ink/12"}`} />}
          </div>
          <div className={`pb-4 ${item.reached ? "" : "text-slate"}`}>
            <p className="font-semibold leading-6">{item.title}</p>
            {item.note && <p className="text-sm text-slate">{item.note}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

function HistoryList({ history, labels }: { history: History[]; labels: Record<string, string> }) {
  return (
    <ol className="space-y-4">
      {[...history].reverse().map((entry, index) => {
        const code = entry.statut || entry.status || "";
        const url = fileUrl(entry.fichierUrl);
        return (
          <li key={`${entry.date ?? entry.createdAt}-${index}`} className="border-l-2 border-amber pl-4">
            <div className="flex flex-wrap justify-between gap-x-3">
              <p className="font-semibold">{labels[code] || code || "Mise à jour"}</p>
              <time className="text-xs text-slate">{dateTime(entry.date || entry.createdAt)}</time>
            </div>
            {entry.commentaire && <p className="mt-1 text-slate">{entry.commentaire}</p>}
            {url && <a href={url} target="_blank" rel="noreferrer" className="mt-1.5 inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"><i className="fa-solid fa-paperclip" aria-hidden="true" />{entry.fichierNom || "Fichier joint"}</a>}
          </li>
        );
      })}
    </ol>
  );
}

function Aside({ amountLabel, amount, question }: { amountLabel: string; amount: number | null; question: string }) {
  return (
    <aside className="min-w-0 space-y-3 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
      {amount !== null && amount > 0 && (
        <section className={panel}>
          <h2 className="text-sm text-slate">{amountLabel}</h2>
          <p className="my-1 font-display text-2xl font-bold">{fcfa(amount)}</p>
          <p className="text-xs text-slate">Le règlement se fait depuis votre espace Ahiyoyo.</p>
          <a href={APPLICATION_URL} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
            Accéder à mon espace <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true" />
          </a>
        </section>
      )}
      <a href={whatsappUrl(question)} target="_blank" rel="noreferrer"
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-ink/15 bg-paper-alt px-4 text-sm font-semibold transition hover:border-amber hover:bg-tint">
        <i className="fa-regular fa-message" aria-hidden="true" />Poser une question
      </a>
      <Link href="/tarifs" className="block py-2 text-center text-sm font-semibold text-accent hover:underline">Voir les départs et tarifs</Link>
    </aside>
  );
}

function ParcelResult({ data }: { data: Row }) {
  const articles = (Array.isArray(data.articles) ? data.articles : []) as Article[];
  const history = (Array.isArray(data.historique) ? data.historique : []) as History[];
  const statusHistory = (Array.isArray(data.statusHistory) ? data.statusHistory : []) as History[];
  const tracking = str(data.trackingNumber) ?? "";
  const status = PARCEL_STATUS[str(data.status) ?? ""] ?? str(data.status) ?? PARCEL_STEPS[0];
  const index = PARCEL_STEPS.indexOf(status);
  const current = index >= 0 ? index + 1 : 0;
  const destination = str(data.destinationCity) ?? str(data.destinationCountry) ?? "";

  // Latest date seen for each step, from the status history.
  const dates = new Map<string, string>();
  for (const entry of [...statusHistory, ...history]) {
    const label = PARCEL_STATUS[entry.status || entry.statut || ""];
    const when = entry.createdAt || entry.date;
    if (label && when && (!dates.has(label) || new Date(when) > new Date(dates.get(label)!))) dates.set(label, when);
  }
  if (!dates.has(PARCEL_STEPS[0]) && str(data.createdAt)) dates.set(PARCEL_STEPS[0], String(data.createdAt));

  const milestones = [
    { id: 1, title: "Enregistré" }, { id: 2, title: "Reçu à l’entrepôt" }, { id: 3, title: "En route" },
    current === 7 ? { id: 7, title: "Livré" } : { id: 6, title: `Prêt à retirer${destination ? ` à ${destination}` : ""}` },
  ].map((step, i, all) => {
    const reached = current >= step.id;
    const active = reached && current < (all[i + 1]?.id ?? Infinity);
    return { title: step.title, reached, current: active,
      note: active && step.id === 3 ? status : reached ? day(dates.get(PARCEL_STEPS[step.id - 1])) : step.id === 3 ? "Dès le départ" : null };
  });

  const eta = day(str(data.estimatedDeliveryAt), true);
  const weight = numberOf(data.weightKg, data.weight, data.poids);
  const isSea = data.shippingMode === "bateau";
  const volume = numberOf(data.volumeValue);
  const carrierNumber = str(data.carrierTrackingNumber);
  const details: Array<[string, string | null]> = [
    ["Numéro", tracking],
    ["Type", str(data.parcelType) ?? str(data.type) ?? str(data.category)],
    ["Poids réel", weight !== null ? `${weight.toLocaleString("fr-FR")} kg` : null],
    ["Cartons", str(numberOf(data.cartonsCount, data.boxesCount, data.nbCartons))],
    [isSea ? "Volume" : "Poids déclaré", volume !== null ? `${volume.toLocaleString("fr-FR")} ${str(data.volumeUnit) ?? (isSea ? "CBM" : "kg")}` : null],
    ["Transporteur", str(data.transporter)],
    ["Suivi du fournisseur", carrierNumber ? `${str(data.otherCarrierName) ?? str(data.carrierName) ?? "Fournisseur"} : ${carrierNumber}` : null],
    ["Enregistré le", dateTime(str(data.createdAt))],
  ];
  const title = articles.length === 1 ? articles[0].description || tracking : articles.length ? `Colis de ${articles.length} articles` : tracking;

  return (
    <>
      <h1 className="font-display text-3xl font-bold md:text-4xl">{title}</h1>
      <p className="mb-7 mt-1.5 text-slate">
        {modeLabel(data.shippingMode)}, {str(data.originCity) ?? str(data.originCountry)} → {destination}.
        {current > 0 && current < 6 && eta && ` Arrivée estimée le ${eta}.`} <span className="font-mono-tag text-xs">{tracking}</span>
      </p>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(290px,1fr)]">
        <div className="min-w-0 space-y-4">
          <section aria-label="Avancement du colis" className={panel}>
            {current === 0 ? <p className="font-semibold">{status}</p> : <Milestones items={milestones} />}
            <details className="group mt-1">
              <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-semibold text-accent [&::-webkit-details-marker]:hidden">
                Voir les 7 étapes <i className="fa-solid fa-chevron-down text-[10px] transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ol className="space-y-2.5 text-sm">
                {PARCEL_STEPS.map((step, i) => (
                  <li key={step} className="flex flex-wrap justify-between gap-x-3">
                    <span className={i + 1 === current ? "font-bold" : ""}>{step}</span>
                    <span className="text-slate">{dateTime(dates.get(step)) ?? (i + 1 > current ? "À venir" : "-")}</span>
                  </li>
                ))}
              </ol>
            </details>
          </section>
          {articles.length > 0 && (
            <Collapsible title={articles.length === 1 ? "Article et valeur" : "Articles et valeurs"}>
              <ul className="space-y-3">
                {articles.map((article, i) => {
                  const image = fileUrl(article.imageUrl);
                  return (
                    <li key={article.id ?? i} className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element -- article photos come from the backend with arbitrary hosts */}
                      {image && <img src={image} alt={article.description ?? ""} className="h-12 w-12 rounded-lg object-cover" loading="lazy" />}
                      <div className="min-w-0 flex-1">
                        <p className="font-medium">{article.description}</p>
                        <p className="text-slate">{article.quantity} × {money(article.unitPrice, article.currency)}</p>
                      </div>
                      <strong>{money(article.totalPrice, article.currency)}</strong>
                    </li>
                  );
                })}
              </ul>
            </Collapsible>
          )}
          <Collapsible title="Détails du colis">
            <dl className="space-y-2">
              {details.filter(([, value]) => value).map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3"><dt className="text-slate">{label}</dt><dd className="min-w-0 text-right font-semibold [overflow-wrap:anywhere]">{value}</dd></div>
              ))}
            </dl>
          </Collapsible>
          {history.length > 0 && <Collapsible title="Historique du colis"><HistoryList history={history} labels={PARCEL_STATUS} /></Collapsible>}
        </div>
        <Aside amountLabel="Montant du transport" amount={status === "Annulé" ? null : numberOf(data.totalAmount)} question={`Bonjour, j’ai une question sur mon colis ${tracking}`} />
      </div>
    </>
  );
}

function OrderResult({ data }: { data: Row }) {
  const invoice = (data.facture ?? null) as Row | null;
  const lane = (invoice?.ligneTarifaire ?? null) as Row | null;
  const history = (Array.isArray(data.historique) ? data.historique : []) as History[];
  const reference = str(data.reference) ?? "";
  const index = ORDER_STEPS.findIndex(([code]) => code === data.statut);
  const items = ORDER_STEPS.map(([code, label], i) => ({
    title: label, reached: index >= i, current: i === index,
    note: code === "EN_ATTENTE_PAIEMENT" && index > i ? day(str(data.paiementConfirmeAt)) : null,
  }));
  const title = str(invoice?.nomArticle) ?? `Commande ${reference}`;
  const details: Array<[string, string | null]> = [
    ["Référence", reference],
    ["Facture", str(invoice?.numero)],
    ["Transport", lane ? modeLabel(String(lane.modeTransport).toLowerCase() === "maritime" ? "bateau" : String(lane.modeTransport).toLowerCase() === "aerien" ? "avion" : lane.modeTransport) : null],
    ["Délai estimatif", str(invoice?.delaiEstimatif)],
    ["Créée le", dateTime(str(data.createdAt))],
  ];
  return (
    <>
      <h1 className="font-display text-3xl font-bold md:text-4xl">{title}</h1>
      <p className="mb-7 mt-1.5 text-slate">
        Commande <span className="font-mono-tag text-xs">{reference}</span>
        {lane && `. ${str(lane.villeDepart) ?? str(lane.paysDepart)} → ${str(lane.villeDestination) ?? str(lane.paysDestination)}.`}
      </p>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(290px,1fr)]">
        <div className="min-w-0 space-y-4">
          <section aria-label="Avancement de la commande" className={panel}>
            {index < 0 ? <p className="font-semibold">{ORDER_LABELS[String(data.statut)] ?? str(data.statut) ?? "Statut indisponible"}</p> : <Milestones items={items} />}
          </section>
          <Collapsible title="Détails de la commande">
            <dl className="space-y-2">
              {details.filter(([, value]) => value).map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3"><dt className="text-slate">{label}</dt><dd className="min-w-0 text-right font-semibold">{value}</dd></div>
              ))}
            </dl>
          </Collapsible>
          {history.length > 0 && <Collapsible title="Mises à jour"><HistoryList history={history} labels={ORDER_LABELS} /></Collapsible>}
        </div>
        <Aside amountLabel="Montant de la commande" amount={numberOf(invoice?.montantTotal)} question={`Bonjour, j’ai une question sur ma commande ${reference}`} />
      </div>
    </>
  );
}

export default function TrackingView() {
  const params = useSearchParams();
  const router = useRouter();
  const reference = (params.get("q") || params.get("number") || "").trim();
  // Result of the last lookup, tagged with its reference: while it does not match
  // the reference in the URL, a lookup is in progress.
  const [lookup, setLookup] = useState<{ reference: string; result: Result | null; error: string } | null>(null);

  useEffect(() => {
    if (!reference) return;
    let cancelled = false;
    const done = (result: Result | null, error = "") => { if (!cancelled) setLookup({ reference, result, error }); };
    fetch(`${API_URL}/api/tracking?q=${encodeURIComponent(reference)}`, { headers: { Accept: "application/json" }, cache: "no-store" })
      .then(async (response) => {
        const data = await response.json().catch(() => null) as Row | null;
        if (response.status === 404) throw new Error("Référence introuvable. Vérifiez le numéro saisi.");
        if (!response.ok || !data) throw new Error(str(data?.message) ?? "Impossible de charger le suivi pour le moment. Réessayez.");
        const isOrder = data.type === "commande" || Boolean(data.reference && "facture" in data);
        if (!isOrder && !data.trackingNumber) throw new Error("Impossible de charger le suivi pour le moment. Réessayez.");
        done({ kind: isOrder ? "commande" : "colis", data });
      })
      .catch((cause: Error) => done(null, cause.message || "Impossible de charger le suivi pour le moment. Réessayez."));
    return () => { cancelled = true; };
  }, [reference]);

  const current = reference && lookup?.reference === reference ? lookup : null;
  const loading = !!reference && !current;
  const result = current?.result ?? null;
  const error = current?.error ?? "";

  if (result) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-8 md:px-6 md:py-12 [overflow-wrap:anywhere]">
        <button type="button" onClick={() => router.push("/suivi")} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
          <i className="fa-solid fa-arrow-left text-xs" aria-hidden="true" />Autre recherche
        </button>
        {result.kind === "colis" ? <ParcelResult data={result.data} /> : <OrderResult data={result.data} />}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-5 py-16 text-center md:py-24">
      <span className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-tint text-xl text-accent -rotate-6"><i className="fa-solid fa-box" aria-hidden="true" /></span>
      <h1 className="font-display text-3xl font-bold md:text-4xl">Suivre un colis ou une commande</h1>
      <p className="mt-3 text-slate">Saisissez votre numéro de suivi pour voir où en est votre envoi. Aucune connexion n’est nécessaire.</p>
      <TrackingBar size="lg" className="mt-8 text-left" />
      {loading && <p role="status" className="mt-6 text-sm text-slate"><i className="fa-solid fa-spinner fa-spin mr-2" aria-hidden="true" />Recherche de {reference}…</p>}
      {error && <p role="alert" className="mt-5 rounded-xl border border-postal/25 bg-postal/10 px-4 py-3 text-sm text-ink"><i className="fa-solid fa-circle-exclamation mr-2 text-postal" aria-hidden="true" />{error}</p>}
      <p className="mt-8 text-sm"><Link href="/tarifs" className="font-semibold text-accent hover:underline">Voir les départs et tarifs</Link></p>
    </div>
  );
}
