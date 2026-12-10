import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
import ScrollToTop from "@/components/ScrollToTop";
import SupportWidget from "@/components/SupportWidget";
import { ThemeProvider } from "./theme-provider";
import "./globals.css";

const THEME_INIT_SCRIPT = `(function () {
  var saved = null;
  try { saved = localStorage.getItem('ahiyoyo_theme'); } catch (_) {}
  var dark = saved === 'dark' || (saved !== 'light' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', !!dark);
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
})();`;

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700"] });
const ibmPlexMono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["500", "600"] });

export const metadata: Metadata = {
  title: "Ahiyoyo - Achetez, vendez et expédiez à l'international depuis l'Afrique",
  description: "Sourcing en Chine, vérification produit, paiement fournisseur et transport groupé : Ahiyoyo s'occupe de tout, du premier devis jusqu'à la livraison.",
  icons: {
    icon: { url: "data:image/png;base64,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", type: "image/png" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`h-full antialiased ${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider>
          {children}
          <ScrollToTop />
          <SupportWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
