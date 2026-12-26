import type { Metadata } from "next";
import Link from "next/link";
import { about, brand, faq, rolePath } from "@/content/site";
import { JsonLd } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/analytics";
import { Hero } from "./hero";
import { RouteMap } from "./route-map";
import { GuideList } from "./guide-list";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: brand, inLanguage: "tr" },
            {
              "@type": "FAQPage",
              mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
            },
          ],
        }}
      />
      <Hero />
      <RouteMap />

      <section className="border-y-2 border-ink bg-sun">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="max-w-2xl font-display text-4xl font-extrabold md:text-5xl">{about.title}</h2>
          <p className="mt-4 max-w-2xl text-lg">{about.text}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {about.sides.map((side) => (
              <div key={side.role} className="flex flex-col rounded-3xl border-2 border-ink bg-cream p-7">
                <h3 className="font-display text-2xl font-extrabold">{side.title}</h3>
                <ul className="mt-4 mb-6 grid gap-3">
                  {side.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden="true" className="font-bold text-cobalt">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <Link href={rolePath[side.role]} className="mt-auto w-fit rounded-full bg-cobalt px-5 py-2.5 font-bold text-cream hover:bg-ink">
                  {side.role === "brand" ? "Marka başvurusu" : "Creator başvurusu"} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20">
        <h2 className="mb-8 font-display text-4xl font-extrabold">Başlamadan oku</h2>
        <GuideList />
      </section>

      <section id="sss" className="mx-auto max-w-3xl px-5 pb-24">
        <h2 className="mb-6 font-display text-4xl font-extrabold">Sık sorulanlar</h2>
        {faq.map(({ q, a }) => (
          <details key={q} className="group border-b-2 border-ink">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold">
              {q}
              <span aria-hidden="true" className="text-2xl text-cobalt transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pb-4">{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
