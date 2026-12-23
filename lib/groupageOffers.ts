export type OfferKind = "maritime" | "air";
export type PriceTier = { id?: number; ordre?: number; pourcentageMin: number; pourcentageMax: number; prixParCbm?: number | string | null; prixParKg?: number | string | null };
export type PaymentTerms = { acomptePourcentage: number; echeanceSolde: string; moyensAcceptes: string[] };
export type PublicOffer = {
  id: string;
  titre?: string;
  reference?: string;
  statut: string;
  visiblePubliquement?: boolean;
  corridor?: { paysDepart?: string; villeDepart?: string; paysDestination?: string; villeDestination?: string };
  adresseDepot?: string | null;
  instructionsDepot?: string | null;
  dateClotureCible?: string | null;
  dateDepartEstimee?: string | null;
  delaiJours?: number | null;
  tarifActuelParCbm?: number | string | null;
  tarifActuelParKg?: number | string | null;
  volumeMinimumCbm?: number | string | null;
  volumeDisponibleCbm?: number | string | null;
  poidsDisponibleKg?: number | string | null;
  dateOuverture?: string | null;
  conditions?: string | null;
  conditionsPaiement?: PaymentTerms | null;
  capaciteCbm?: number | string | null;
  volumeRempliCbm?: number | string | null;
  capaciteKg?: number | string | null;
  poidsRempliKg?: number | string | null;
  poidsMinimumKg?: number | string | null;
  pourcentageRemplissage?: number | string | null;
  signalRemplissage?: string | null;
  paliersTarifaires?: PriceTier[] | null;
};
export type OfferEntry = { kind: OfferKind; offer: PublicOffer };
export const OFFER_ENDPOINTS: Record<OfferKind, string> = {
  maritime: "/api/maritime/containers",
  air: "/api/air-groupage/offers",
};
export const APPLICATION_URL = "https://app.ahiyoyo.com";

export function readOffers(payload: unknown, kind: OfferKind): OfferEntry[] {
  const rows = Array.isArray(payload) ? payload : (payload as { data?: unknown } | null)?.data;
  if (!Array.isArray(rows)) throw new Error("INVALID_OFFERS_RESPONSE");
  return rows.filter((row): row is PublicOffer => !!row && typeof row.id === "string" && row.id.length > 0 && row.statut === "OUVERT" && row.visiblePubliquement !== false)
    .map(offer => ({ kind, offer }));
}

export function currentPrice({ kind, offer }: OfferEntry) {
  const value = Number(kind === "maritime" ? offer.tarifActuelParCbm : offer.tarifActuelParKg);
  return Number.isFinite(value) && value > 0 ? value : null;
}

export function canUseOffer(entry: OfferEntry) {
  const { offer, kind } = entry;
  const corridor = offer.corridor;
  const remaining = Number(kind === "maritime" ? offer.volumeDisponibleCbm : offer.poidsDisponibleKg);
  return !!offer.id && offer.statut === "OUVERT" && offer.visiblePubliquement !== false && !!corridor?.paysDepart && !!corridor.villeDepart && !!corridor.paysDestination && !!corridor.villeDestination && currentPrice(entry) !== null && Number.isFinite(remaining) && remaining > 0;
}

export function signupUrl({ kind, offer }: OfferEntry, quantity?: number, promoCode?: string) {
  const params = [`${kind === "maritime" ? "offre" : "offreAerienne"}=${encodeURIComponent(offer.id)}`];
  if (quantity !== undefined && Number.isFinite(quantity) && quantity > 0) params.push(`quantite=${encodeURIComponent(quantity)}`);
  if (promoCode?.trim()) params.push(`promoCode=${encodeURIComponent(promoCode.trim())}`);
  return `${APPLICATION_URL}/expedier-colis?${params.join("&")}`;
}

export function detailUrl({ kind, offer }: OfferEntry) {
  return `${APPLICATION_URL}/${kind === "maritime" ? "groupage-maritime" : "groupage-aerien"}/${encodeURIComponent(offer.id)}`;
}

export function formatOfferDate(value?: string | null) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? date.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Porto-Novo" }) : null;
}

export function shareOffer(entry: OfferEntry) {
  const { offer, kind } = entry;
  const c = offer.corridor;
  const price = currentPrice(entry);
  return ["AHIYOYO", offer.titre, offer.reference ? `Offre : ${offer.reference}` : null,
    `Transport : ${kind === "maritime" ? "Maritime" : "Aérien"}`,
    `Départ : ${c?.villeDepart || "-"}, ${c?.paysDepart || "-"}`,
    `Destination : ${c?.villeDestination || "-"}, ${c?.paysDestination || "-"}`,
    price !== null ? `Tarif affiché : ${price.toLocaleString("fr-FR")} FCFA / ${kind === "maritime" ? "CBM" : "KG"}` : "Tarif à consulter sur la fiche.",
    offer.adresseDepot?.trim() ? `Adresse de dépôt :\n${offer.adresseDepot}` : null,
    offer.instructionsDepot?.trim() ? `Instructions :\n${offer.instructionsDepot}` : null,
    `Date limite de dépôt : ${formatOfferDate(offer.dateClotureCible) || "à confirmer"}`,
    `Départ estimé : ${formatOfferDate(offer.dateDepartEstimee) || "à confirmer"}`,
    typeof offer.delaiJours === "number" && Number.isInteger(offer.delaiJours) && offer.delaiJours > 0
      ? `Délai estimatif de transport : ${offer.delaiJours} ${offer.delaiJours === 1 ? "jour" : "jours"} après le départ réel.` : null,
    "Consultez la fiche pour vérifier le tarif actuel et la disponibilité.",
    detailUrl(entry),
  ].filter(Boolean).join("\n\n");
}

// ---- Presentation helpers shared by the "Départs et tarifs" pages ----

const TIME_ZONE = "Africa/Porto-Novo";
const num = (value: unknown) => { const n = Number(value); return Number.isFinite(n) ? n : null; };

export const modeLabel = (kind: OfferKind) => (kind === "maritime" ? "Bateau" : "Avion");
export const unitLabel = (kind: OfferKind) => (kind === "maritime" ? "CBM" : "kg");

/** "Chine - Cotonou (Articles ordinaires)" -> "Avion, articles ordinaires". */
export function shortTitle({ kind, offer }: OfferEntry) {
  const inner = offer.titre?.match(/\(([^)]+)\)\s*$/)?.[1]?.trim();
  const label = inner ? inner.charAt(0).toLowerCase() + inner.slice(1) : offer.titre || offer.reference || "offre";
  return `${modeLabel(kind)}, ${label}`;
}

/** Landing page URL of the offer detail: /tarifs/avion/<id> or /tarifs/bateau/<id>. */
export function offerPath({ kind, offer }: OfferEntry) {
  return `/tarifs/${kind === "maritime" ? "bateau" : "avion"}/${encodeURIComponent(offer.id)}`;
}

export function kindFromSlug(slug: string): OfferKind | null {
  return slug === "bateau" ? "maritime" : slug === "avion" ? "air" : null;
}

export function minimumQuantity({ kind, offer }: OfferEntry) {
  const value = num(kind === "maritime" ? offer.volumeMinimumCbm : offer.poidsMinimumKg ?? 1);
  return value !== null && value > 0 ? value : null;
}

export function remainingQuantity({ kind, offer }: OfferEntry) {
  return num(kind === "maritime" ? offer.volumeDisponibleCbm : offer.poidsDisponibleKg);
}

export function capacity({ kind, offer }: OfferEntry) {
  return num(kind === "maritime" ? offer.capaciteCbm : offer.capaciteKg);
}

export function fillPercent({ offer }: OfferEntry) {
  const value = num(offer.pourcentageRemplissage);
  return value === null ? null : Math.min(100, Math.max(0, value));
}

export function tierPrice({ kind }: OfferEntry, tier: PriceTier) {
  const value = num(kind === "maritime" ? tier.prixParCbm : tier.prixParKg);
  return value !== null && value > 0 ? value : null;
}

export function formatAmount(value: number) {
  return value.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
}

function validDate(value?: string | null) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? date : null;
}

/** "25 déc." */
export function formatShortDate(value?: string | null) {
  const date = validDate(value);
  return date ? date.toLocaleDateString("fr-FR", { day: "numeric", month: "short", timeZone: TIME_ZONE }) : null;
}

/** "25 décembre 2026", with "1er" for the first day of the month. */
export function formatLongDate(value?: string | null) {
  const date = validDate(value);
  if (!date) return null;
  const text = date.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: TIME_ZONE });
  return text.replace(/^1 /, "1er ");
}

/** Day and month for the date tile of a departure: { day: "1er", month: "janv." }. */
export function dateTile(value?: string | null) {
  const date = validDate(value);
  if (!date) return null;
  const day = date.toLocaleDateString("fr-FR", { day: "numeric", timeZone: TIME_ZONE });
  const month = date.toLocaleDateString("fr-FR", { month: "short", timeZone: TIME_ZONE });
  return { day: day === "1" ? "1er" : day, month };
}

export const SIGNAL_LABELS: Record<string, string> = {
  OFFRE_OUVERTE: "Offre ouverte",
  CONTENEUR_OUVERT: "Conteneur ouvert",
  REMPLISSAGE_EN_COURS: "Remplissage en cours",
  BIENTOT_COMPLET: "Bientôt complet",
  COMPLET: "Complet",
};

export const PAYMENT_DEADLINES: Record<string, string> = {
  ENREGISTREMENT: "à l’enregistrement",
  DEPOT: "au dépôt",
  AVANT_DEPART: "avant le départ",
  ARRIVEE: "à l’arrivée",
  AVANT_LIVRAISON: "avant la livraison",
};

export const PAYMENT_METHODS: Record<string, string> = {
  MOBILE_MONEY: "Mobile Money",
  CARTE: "Carte",
  VIREMENT: "Virement",
  ESPECES: "Espèces",
  CHEQUE: "Chèque",
};
