import type { Metadata } from "next";
import { brand } from "@/content/site";
import { openGraph } from "@/lib/seo";
import { GuideList } from "../guide-list";

const title = `Başlangıç rehberi | ${brand}`;
const description = "TikTok Shop’ta ilk adımlar: ürün sayfası, creator hesabı ve sipariş düzeni üzerine kısa yazılar.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/rehber" },
  openGraph: openGraph({ url: "/rehber", title, description }),
};

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <h1 className="font-display text-5xl font-extrabold">Başlangıç rehberi</h1>
      <p className="mt-3 mb-10 text-lg">{description}</p>
      <GuideList />
    </div>
  );
}
