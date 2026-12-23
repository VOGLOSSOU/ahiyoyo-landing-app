import { cache } from "react";
import { API_URL } from "./apiUrl";
import { OFFER_ENDPOINTS, readOffers, type OfferEntry, type OfferKind, type PublicOffer } from "./groupageOffers";

export type OffersResult = { entries: OfferEntry[]; errors: string[] };

async function getJson(path: string, attempts = 2): Promise<unknown> {
  try {
    const response = await fetch(`${API_URL}${path}`, { headers: { Accept: "application/json" }, cache: "no-store" });
    if (!response.ok) throw Object.assign(new Error("REQUEST_FAILED"), { status: response.status });
    return await response.json();
  } catch (error) {
    // The backend sometimes fails for a moment: try once more, except for a real "not found".
    if (attempts <= 1 || (error as { status?: number }).status === 404) throw error;
    await new Promise((resolve) => setTimeout(resolve, 400));
    return getJson(path, attempts - 1);
  }
}

/** Open offers of both modes. A failing mode is reported, the other one is still shown. */
export async function fetchOpenOffers(): Promise<OffersResult> {
  const kinds: OfferKind[] = ["air", "maritime"];
  const results = await Promise.all(kinds.map(async (kind) => {
    try {
      return { entries: readOffers(await getJson(OFFER_ENDPOINTS[kind]), kind), error: null };
    } catch {
      return { entries: [], error: `Impossible de charger les offres ${kind === "maritime" ? "maritimes" : "aériennes"}.` };
    }
  }));
  return {
    entries: results.flatMap((result) => result.entries),
    errors: results.map((result) => result.error).filter((error): error is string => !!error),
  };
}

/** One offer, or null when it does not exist (or is not public). */
export const fetchOffer = cache(async (kind: OfferKind, id: string): Promise<OfferEntry | null> => {
  try {
    const payload = await getJson(`${OFFER_ENDPOINTS[kind]}/${encodeURIComponent(id)}`);
    const offer = ((payload as { data?: unknown })?.data ?? payload) as PublicOffer | null;
    if (!offer || typeof offer.id !== "string" || offer.visiblePubliquement === false) return null;
    return { kind, offer };
  } catch (error) {
    if ((error as { status?: number }).status === 404) return null;
    throw error;
  }
});
