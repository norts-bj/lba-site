import type { Metadata, Viewport } from "next";
import { Caveat, Fredoka, Nunito } from "next/font/google";
import { Suspense } from "react";
import { getSearchIndex, getSettings } from "@/lib/catalog";
import { SiteProvider } from "@/components/site-provider";
import { Footer, Header, MobileBar } from "@/components/header";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", weight: ["500", "600", "700"] });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", weight: ["500", "600", "700", "800"] });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", weight: ["600", "700"] });

export const metadata: Metadata = {
  title: { default: "Les Box d'Ameley : des livres à lire, des box à offrir", template: "%s · Les Box d'Ameley" },
  description: "Livres à l'unité et box de livres à offrir, préparées à la main. Commande sur WhatsApp.",
  icons: { icon: "/logo-lba.png" },
};

// Lecture de la base à chaque visite : les changements faits dans l'admin sont visibles tout de suite.
export const dynamic = "force-dynamic";

export const viewport: Viewport = { themeColor: "#CC2226" };

async function Site({ children }: { children: React.ReactNode }) {
  const [settings, index] = await Promise.all([getSettings(), getSearchIndex()]);
  return (
    <SiteProvider settings={settings} index={index}>
      <Header />
      <main>{children}</main>
      <Footer />
      <MobileBar />
    </SiteProvider>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${fredoka.variable} ${nunito.variable} ${caveat.variable}`}>
      <body>
        <Suspense fallback={<p className="wrap" style={{ padding: 40, fontWeight: 700 }}>Chargement…</p>}>
          <Site>{children}</Site>
        </Suspense>
      </body>
    </html>
  );
}
