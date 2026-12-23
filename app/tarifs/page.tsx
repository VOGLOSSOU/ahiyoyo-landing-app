import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OffersBoard from "@/components/offers/OffersBoard";
import { fetchOpenOffers } from "@/lib/groupageApi";

export const metadata: Metadata = {
  title: "Départs et tarifs - Ahiyoyo",
  description: "Les prochains départs en avion et en bateau, leurs tarifs, dates limites de dépôt et adresses de dépôt Ahiyoyo.",
};

export const dynamic = "force-dynamic";

export default async function TariffsPage() {
  const { entries, errors } = await fetchOpenOffers();
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-(--header-h)">
        <OffersBoard entries={entries} errors={errors} />
      </main>
      <Footer />
    </>
  );
}
