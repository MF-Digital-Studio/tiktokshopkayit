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
      <Link href="/rehber" className="text-sm font-bold underline">← Tüm yazılar</Link>
      <h1 className="mt-5 font-display text-4xl font-extrabold md:text-5xl">{guide.title}</h1>
      <p className="mt-4 text-lg">{guide.text}</p>
      {guide.sections.map((s) => (
        <section key={s.heading} className="mt-8 border-l-4 border-tangerine pl-5">
          <h2 className="font-display text-2xl font-extrabold">{s.heading}</h2>
          <p className="mt-2 leading-relaxed">{s.text}</p>
        </section>
      ))}
      <Link href={rolePath[guide.role]} className="mt-10 inline-block rounded-full border-2 border-ink bg-tangerine px-6 py-3 font-display text-lg font-extrabold">
        {guide.role === "brand" ? "Marka başvurusu" : "Creator başvurusu"} →
      </Link>
      <h2 className="mt-16 mb-5 font-display text-2xl font-extrabold">Diğer yazılar</h2>
      <GuideList except={guide.slug} />
    </article>
  );
}
