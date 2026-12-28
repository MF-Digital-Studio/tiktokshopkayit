import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brand, guides, guidesUpdated, rolePath } from "@/content/site";
import { openGraph } from "@/lib/seo";
import { JsonLd } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/analytics";
import { GuideList } from "../../guide-list";

type Props = { params: Promise<{ slug: string }> };

export const instant = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) return {};
  const title = `${guide.title} | ${brand}`;
  const url = `/rehber/${guide.slug}`;
  return {
    title,
    description: guide.text,
    alternates: { canonical: url },
    openGraph: openGraph({ type: "article", url, title, description: guide.text }),
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) notFound();
  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.title,
          description: guide.text,
          inLanguage: "tr",
          dateModified: guidesUpdated,
          author: { "@type": "Organization", name: brand, url: `${SITE_URL}/` },
          mainEntityOfPage: `${SITE_URL}/rehber/${guide.slug}`,
        }}
      />
      <Link href="/rehber" className="text-sm font-bold text-cyan underline">← Tüm yazılar</Link>
      <h1 className="mt-5 font-display text-5xl leading-[1.08] uppercase md:text-7xl">{guide.title}</h1>
      <p className="mt-5 text-lg text-white/80">{guide.text}</p>
      {guide.sections.map((s) => (
        <section key={s.heading} className="mt-8 border-l-4 border-pink pl-5">
          <h2 className="font-display text-3xl tracking-wide uppercase">{s.heading}</h2>
          <p className="mt-2 leading-relaxed text-white/80">{s.text}</p>
        </section>
      ))}
      <Link href={rolePath[guide.role]} className="btn-pop mt-12 inline-block rounded-xl bg-pink px-8 py-3.5 font-display text-2xl uppercase">
        {guide.role === "brand" ? "Marka başvurusu" : "Creator başvurusu"} →
      </Link>
      <h2 className="mt-20 mb-6 font-display text-3xl uppercase">Diğer yazılar</h2>
      <GuideList except={guide.slug} />
    </article>
  );
}
