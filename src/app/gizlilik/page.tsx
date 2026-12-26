import { notice } from "@/content/legal";

export const metadata = { title: "Gizlilik ve aydınlatma metni", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-14 text-sm leading-relaxed">
      <h1 className="mb-3 font-display text-3xl font-extrabold">{notice.title}</h1>
      <p className="mb-8">{notice.intro}</p>
      {notice.sections.map((s) => (
        <section key={s.heading} className="mb-6">
          <h2 className="mb-1 font-bold">{s.heading}</h2>
          {s.paragraphs?.map((p) => (
            <p key={p} className="mt-1">{p}</p>
          ))}
          {s.items && (
            <ul className="mt-1 list-disc space-y-0.5 pl-5">
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
