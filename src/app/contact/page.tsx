import type { Metadata } from "next";
import { getSettings } from "@/lib/catalog";
import { OrPh } from "@/components/bits";
import { ContactForm } from "@/components/contact-form";
import { FaqGroups } from "@/components/faq-groups";

export const metadata: Metadata = { title: "Contact et questions fréquentes" };

export default async function ContactPage() {
  const s = await getSettings();
  const phone = s.whatsappNumber ? "+" + s.whatsappNumber.replace(/\D/g, "") : "";
  return (
    <>
      <section className="wrap page-head enter" aria-labelledby="c-title">
        <div className="hand">une question ? on répond vite</div>
        <h1 id="c-title">Contact</h1>
        <p>Le plus simple, c&apos;est WhatsApp : commande, conseil, question sur une box, tout passe par là.</p>
        <div className="contact-cards" style={{ marginTop: 14 }}>
          <div>
            <div className="k">WhatsApp</div>
            <div className="v">
              <OrPh value={phone} ph="numéro LBA" />
            </div>
          </div>
          <div>
            <div className="k">E-mail</div>
            <div className="v">{s.email ? <a href={`mailto:${s.email}`}>{s.email}</a> : <OrPh value="" ph="adresse e-mail" />}</div>
          </div>
          <div>
            <div className="k">Réseaux sociaux</div>
            <div className="v">
              <OrPh value={s.socials} ph="Instagram, Facebook, TikTok…" />
            </div>
          </div>
          <div>
            <div className="k">Horaires de réponse</div>
            <div className="v">
              <OrPh value={s.hours} ph="jours et heures" />
            </div>
          </div>
        </div>
      </section>

      <section className="wrap" aria-labelledby="m-title" style={{ padding: "36px 24px 64px" }}>
        <ContactForm />
      </section>

      <section id="faq" className="wrap" aria-labelledby="f-title" style={{ paddingBottom: 72 }}>
        <div className="hand">avant de nous écrire</div>
        <h2 id="f-title" style={{ fontSize: 44, fontWeight: 700, margin: "2px 0 20px" }}>
          Questions fréquentes
        </h2>
        <FaqGroups
          groups={[
            ["commander", "Commander"],
            ["box", "Les box"],
            ["livraison", "Livraison"],
            ["paiement", "Paiement et retours"],
          ]}
          items={[
            { g: "commander", q: "Comment je passe commande ?", a: "Sur la fiche d\u2019un livre ou d\u2019une box, appuie sur « Commander sur WhatsApp ». Le message est déjà rédigé, tu n\u2019as qu\u2019à l\u2019envoyer. On te répond pour confirmer." },
            { g: "commander", q: "Il n\u2019y a pas de panier ?", a: "Pas pour l\u2019instant : chaque commande se fait sur WhatsApp. Tu peux demander plusieurs livres dans le même message." },
            { g: "commander", q: "Un livre est épuisé, je peux le réserver ?", a: "Oui : sur sa fiche, appuie sur « Être prévenu sur WhatsApp » et on te recontacte s\u2019il revient." },
            { g: "box", q: "Je peux composer ma propre box ?", a: "Oui, depuis la page des box : tu choisis un livre, les petits plus et la couleur de la boîte." },
            { g: "box", q: "Je peux ajouter un mot pour la personne ?", a: "Oui, jusqu\u2019à 160 caractères. On l\u2019écrit sur la carte glissée dans la box." },
            { g: "livraison", q: "Vous livrez où, et en combien de temps ?", a: <OrPh value={s.delivery} ph="Zones de livraison et délais, à compléter avec Annette" /> },
            { g: "livraison", q: "Combien coûte la livraison ?", a: <OrPh value="" ph="Frais de livraison ou retrait gratuit, à compléter" /> },
            { g: "paiement", q: "Comment je paie ?", a: <OrPh value={s.payment} ph="Moyens de paiement acceptés, à confirmer" /> },
            { g: "paiement", q: "Je peux échanger ou retourner un livre ?", a: <OrPh value="" ph="Règle d’échange et de retour, à compléter" /> },
          ]}
        />
      </section>
    </>
  );
}
