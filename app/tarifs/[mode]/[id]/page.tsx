import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OfferDetail from "@/components/offers/OfferDetail";
import { fetchOffer } from "@/lib/groupageApi";
import { kindFromSlug, shortTitle } from "@/lib/groupageOffers";

type Params = Promise<{ mode: string; id: string }>;

export const dynamic = "force-dynamic";

async function load(params: Params) {
  const { mode, id } = await params;
  const kind = kindFromSlug(mode);
  return kind ? fetchOffer(kind, decodeURIComponent(id)) : null;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const entry = await load(params).catch(() => null);
  if (!entry) return { title: "Offre introuvable - Ahiyoyo" };
  const c = entry.offer.corridor;
  return {
    title: `${shortTitle(entry)} - Départs et tarifs Ahiyoyo`,
    description: `${c?.villeDepart ?? ""} → ${c?.villeDestination ?? ""} : dates, tarif actuel, adresse de dépôt et conditions de l’offre ${entry.offer.reference ?? ""}.`,
  };
}

export default async function OfferPage({ params }: { params: Params }) {
  const entry = await load(params);
  if (!entry) notFound();
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-(--header-h)">
        <OfferDetail entry={entry} />
      </main>
      <Footer />
    </>
  );
}
