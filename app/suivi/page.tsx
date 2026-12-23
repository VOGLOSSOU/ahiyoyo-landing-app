import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TrackingView from "@/components/tracking/TrackingView";

export const metadata: Metadata = {
  title: "Suivi de colis et commande - Ahiyoyo",
  description: "Suivez publiquement votre colis ou votre commande Ahiyoyo grâce à votre référence.",
};

export default function TrackingPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-(--header-h)">
        <Suspense fallback={<div className="min-h-[70vh] bg-paper" />}>
          <TrackingView />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
