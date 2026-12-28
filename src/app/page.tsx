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

      {/* İki taraf: kenardan kenara iki renk */}
      <section>
        <div className="border-t border-white/15">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="max-w-4xl font-display text-5xl leading-[1.15] uppercase md:text-7xl">{about.title}</h2>
            <p className="mt-6 max-w-2xl text-xl leading-snug text-white/75">{about.text}</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2">
          {about.sides.map((side, index) => (
            <div key={side.role} className={`flex flex-col px-5 py-14 text-night md:px-12 ${index ? "bg-cyan" : "bg-pink"}`}>
              <h3 className="font-display text-6xl uppercase md:text-7xl">{side.title}</h3>
              <ul className="mt-8 mb-10 border-t-2 border-night">
                {side.points.map((p) => (
                  <li key={p} className="border-b-2 border-night py-4 text-lg font-semibold">{p}</li>
                ))}
              </ul>
              <Link href={rolePath[side.role]} className="mt-auto flex items-center justify-between bg-night px-6 py-5 font-display text-2xl text-white uppercase transition-[padding,background-color] hover:bg-white hover:px-9 hover:text-night">
                {side.role === "brand" ? "Marka başvurusu" : "Creator başvurusu"}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="mb-10 font-display text-5xl uppercase md:text-7xl">Başlamadan oku</h2>
        <GuideList />
      </section>

      <section id="sss" className="mx-auto max-w-6xl px-5 pb-28">
        <h2 className="mb-10 font-display text-5xl uppercase md:text-7xl">Sık sorulanlar</h2>
        <div className="border-t-2 border-white">
          {faq.map(({ q, a }) => (
            <details key={q} className="group border-b border-white/25">
              <summary className="row-fill flex cursor-pointer list-none items-center justify-between gap-4 px-2 py-6 text-xl font-bold">
                {q}
                <span aria-hidden="true" className="font-display text-4xl leading-none transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl px-2 py-5 text-lg text-white/75">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
