import type { Metadata } from "next";
import LegalDocument from "@/components/LegalDocument";
import { cguContent } from "@/content/legal/cgu";

const pdfUrl = "/documents/cgu-ahiyoyo-27-novembre-2026.pdf";

export const metadata: Metadata = {
  title: "Conditions générales d’utilisation et de services - Ahiyoyo",
  description: "Consultez les Conditions générales d’utilisation et de services de la plateforme Ahiyoyo, version révisée du 27 novembre 2026.",
};

export default function TermsPage() {
  return (
    <LegalDocument
      title="Conditions générales d’utilisation et de services"
      description="Version explicite des règles applicables à la plateforme et aux services proposés par Ahiyoyo."
      version="VERSION RÉVISÉE DU 27 NOVEMBRE 2026 - EN VIGUEUR À COMPTER DU 27 NOVEMBRE 2026"
      pdfUrl={pdfUrl}
      content={cguContent}
      documentType="cgu"
    />
  );
}
