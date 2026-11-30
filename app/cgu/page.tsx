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
      description={'Achats • Paiement de fournisseurs • Expéditions terrestres, maritimes et aériennes\nAchats avec expédition • Voyages d’affaires'}
      version={'Version révisée du 27 novembre 2026\nEn vigueur à compter du 27 novembre 2026\nÉtablie à partir de la version du 31 juillet 2026'}
      pdfUrl={pdfUrl}
      content={cguContent}
      documentType="cgu"
    />
  );
}
