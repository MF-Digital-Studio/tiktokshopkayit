import type { Metadata } from "next";
import Link from "next/link";
import { about, brand, faq, rolePath } from "@/content/site";
import { JsonLd } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/analytics";
import { Hero } from "./hero";
import { RouteMap } from "./route-map";
import { GuideList } from "./guide-list";
import { Marquee } from "./marquee";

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
      <Marquee />
      <RouteMap />

      <section className="border-y border-white/10 bg-black">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <h2 className="max-w-3xl font-display text-5xl leading-[1.08] uppercase md:text-7xl">{about.title}</h2>
          <p className="mt-5 max-w-2xl text-lg text-white/75">{about.text}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {about.sides.map((side) => (
              <div key={side.role} className="lift reveal flex flex-col rounded-3xl p-8">
                <h3 className="font-display text-3xl uppercase">{side.title}</h3>
                <ul className="mt-5 mb-8 grid gap-3 text-white/85">
                  {side.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden="true" className="font-extrabold text-cyan">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <Link href={rolePath[side.role]} className="mt-auto w-fit rounded-xl bg-white px-6 py-3 font-extrabold text-night transition-colors hover:bg-cyan">
                  {side.role === "brand" ? "Marka başvurusu" : "Creator başvurusu"} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-24">
        <h2 className="mb-10 font-display text-5xl uppercase md:text-6xl">Başlamadan oku</h2>
        <GuideList />
      </section>

      <section id="sss" className="mx-auto max-w-3xl px-5 pb-24">
        <h2 className="mb-8 font-display text-5xl uppercase md:text-6xl">Sık sorulanlar</h2>
        {faq.map(({ q, a }) => (
          <details key={q} className="group border-b border-white/15">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-extrabold transition-colors hover:text-cyan">
              {q}
              <span aria-hidden="true" className="text-3xl text-pink transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pb-5 text-white/75">{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
