import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBooks, getBox, getSettings } from "@/lib/catalog";
import { BoxDetail } from "@/components/boxes/box-detail";
import { Composer } from "@/components/boxes/composer";
import { OrPh } from "@/components/bits";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const box = await getBox(decodeURIComponent((await params).slug));
  if (!box) return { title: "Box introuvable" };
  return { title: box.name, description: box.line || undefined, openGraph: box.photoLarge ? { images: [box.photoLarge] } : undefined };
}

export default async function BoxPage({ params }: Props) {
  const { slug } = await params;
  const [box, settings, books] = await Promise.all([getBox(decodeURIComponent(slug)), getSettings(), getBooks()]);
  if (!box) notFound();
  return (
    <>
      <div className="wrap">
        <div className="crumb">
          <Link href="/box" className="btn">
            ← Toutes les box
          </Link>
        </div>
        <BoxDetail
          box={box}
          deliveryLine={
            <>
              Livraison : <OrPh value={settings.delivery} ph="zones et délais" />. Paiement : <OrPh value={settings.payment} ph="moyens acceptés" />.
            </>
          }
        />
      </div>
      <Composer books={books} />
    </>
  );
}
