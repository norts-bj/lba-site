import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/catalog";
import { OrPh, Ph } from "@/components/bits";
import { InfoTabs, type InfoPage } from "@/components/info-tabs";

export const metadata: Metadata = { title: "Infos pratiques" };

type Block = { h: string; lines: React.ReactNode[] };

function Blocks({ title, blocks }: { title: string; blocks: Block[] }) {
  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: 8, marginBottom: 8 }}>
        <h2 style={{ fontSize: 36, fontWeight: 700 }}>{title}</h2>
        <span className="fine">
          Mise à jour : <Ph>[date]</Ph>
        </span>
      </div>
      {blocks.map((b) => (
        <div key={b.h} className="legal-block">
          <h3>{b.h}</h3>
          {b.lines.map((l, i) => (
            <p key={i}>{l}</p>
          ))}
        </div>
      ))}
      <div className="warn" style={{ marginTop: 18, marginBottom: 0 }}>
        Ces textes sont une trame. Ils doivent être relus avant la mise en ligne, surtout les mentions légales et les conditions de vente.
      </div>
    </>
  );
}

// Trame de textes : tout ce qui est entre crochets est à compléter et à faire relire.
export default async function InfosPage() {
  const s = await getSettings();
  const pages: InfoPage[] = [
    {
      id: "livraison",
      label: "Livraison et paiement",
      content: (
        <Blocks
          title="Livraison et paiement"
          blocks={[
            { h: "Où on livre", lines: [<OrPh key="a" value={s.delivery} ph="Villes et quartiers desservis, par exemple Cotonou, Abomey-Calavi, Porto-Novo" />] },
            { h: "En combien de temps", lines: [<Ph key="a">[Délai après confirmation de la commande]</Ph>] },
            { h: "Combien ça coûte", lines: [<Ph key="a">[Frais de livraison par zone, ou à partir de quel montant c’est offert]</Ph>] },
            { h: "Retrait", lines: [<Ph key="a">[Point de retrait possible, adresse et horaires, ou pas de retrait]</Ph>] },
            {
              h: "Comment payer",
              lines: [
                <OrPh key="a" value={s.payment} ph="Moyens acceptés : Mobile Money, espèces à la livraison, autre" />,
                "Le prix affiché sur le site est en FCFA. Le total est confirmé sur WhatsApp avant la livraison.",
              ],
            },
          ]}
        />
      ),
    },
    {
      id: "conditions",
      label: "Conditions de vente",
      content: (
        <Blocks
          title="Conditions de vente"
          blocks={[
            { h: "Commande", lines: ["La commande se fait sur WhatsApp, depuis la fiche d’un livre ou d’une box. Elle est validée quand LBA la confirme par message."] },
            { h: "Prix et disponibilité", lines: ["Les prix sont en FCFA. Un livre « Sur commande » peut demander un délai plus long.", <Ph key="a">[Ce qui se passe si un livre n’est plus disponible après la commande]</Ph>] },
            { h: "Box personnalisées", lines: [<Ph key="a">[Délai de préparation d’une box composée, et si on peut la modifier après confirmation]</Ph>] },
            { h: "Échanges et retours", lines: [<Ph key="a">[Délai pour signaler un problème, état du livre, échange ou remboursement]</Ph>] },
            { h: "Annulation", lines: [<Ph key="a">[Jusqu’à quand on peut annuler, et comment]</Ph>] },
          ]}
        />
      ),
    },
    {
      id: "mentions",
      label: "Mentions légales",
      content: (
        <Blocks
          title="Mentions légales"
          blocks={[
            { h: "Qui édite le site", lines: [<Ph key="a">[Nom de la structure ou de la personne, forme juridique]</Ph>, <Ph key="b">[Adresse]</Ph>, <Ph key="c">[Numéro RCCM et IFU, si la structure en a]</Ph>] },
            { h: "Responsable de la publication", lines: [<Ph key="a">[Nom]</Ph>] },
            { h: "Hébergement", lines: [<Ph key="a">[Nom et adresse de l’hébergeur, par exemple Vercel]</Ph>] },
            {
              h: "Données personnelles",
              lines: [
                "Le site ne garde ni compte client ni panier. Les échanges de commande se font sur WhatsApp.",
                <Ph key="a">[Ce qui est collecté, pourquoi, combien de temps, et comment demander à le supprimer]</Ph>,
              ],
            },
            { h: "Photos et textes", lines: [<Ph key="a">[Qui détient les droits sur les photos de couverture, les visuels et les textes]</Ph>] },
          ]}
        />
      ),
    },
  ];
  return (
    <section className="wrap page-head enter" aria-labelledby="i-title" style={{ paddingBottom: 72 }}>
      <div className="hand">les petites lignes, en clair</div>
      <h1 id="i-title">Infos pratiques</h1>
      <InfoTabs pages={pages} />
      <p style={{ fontWeight: 600 }}>
        Une question qui n&apos;est pas ici ? <Link href="/contact">Écris-nous</Link>.
      </p>
    </section>
  );
}
