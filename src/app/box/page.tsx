import type { Metadata } from "next";
import { getBooks, getBoxes, getSettings } from "@/lib/catalog";
import { BoxList } from "@/components/boxes/box-list";
import { Composer } from "@/components/boxes/composer";
import { Faq } from "@/components/faq";
import { Steps } from "@/components/steps";
import { OrPh } from "@/components/bits";

export const metadata: Metadata = { title: "Les box" };

export default async function BoxesPage({ searchParams }: { searchParams: Promise<{ livre?: string }> }) {
  const [{ livre }, boxes, books, settings] = await Promise.all([searchParams, getBoxes(), getBooks(), getSettings()]);
  return (
    <>
      <BoxList boxes={boxes} />
      <Composer books={books} initial={typeof livre === "string" ? livre : undefined} />
      <Steps
        title="Comment ça marche"
        steps={[
          ["Choisis ou compose ta box", "Une box toute prête, ou la tienne avec le livre de ton choix."],
          ["Envoie-la sur WhatsApp", "Le message part avec ta box et ton petit mot."],
          ["On la prépare à la main", "Puis on convient ensemble de la livraison."],
        ]}
      />
      <section className="wrap" aria-labelledby="faq-title" style={{ paddingBottom: 72 }}>
        <h2 id="faq-title" style={{ fontSize: 40, fontWeight: 700, marginBottom: 22 }}>
          Questions fréquentes
        </h2>
        <Faq
          items={[
            { q: "Est-ce que je peux choisir les livres de ma box ?", a: "Oui. Avec « Compose ta box », tu choisis le livre et on prépare la boîte autour." },
            { q: "Vous livrez où, et en combien de temps ?", a: <OrPh value={settings.delivery} ph="Zones de livraison et délais à compléter" /> },
            { q: "Comment je paie ?", a: <OrPh value={settings.payment} ph="Moyens de paiement à compléter" /> },
            { q: "Il y a un abonnement ?", a: "Pas encore. La box du mois arrive plus tard, tu peux demander à être prévenu." },
          ]}
        />
      </section>
    </>
  );
}
