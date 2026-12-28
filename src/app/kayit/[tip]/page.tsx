import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formDefs } from "@/content/forms";
import { brand, type Role } from "@/content/site";
import { openGraph } from "@/lib/seo";
import { ApplicationForm } from "../../application-form";

const roles: Record<string, Role> = { marka: "brand", creator: "creator" };

type Props = { params: Promise<{ tip: string }> };

// Sayfalar derlemede hazırlanıyor; geçiş için ayrıca iskelet ekran gerekmiyor.
export const instant = false;

export function generateStaticParams() {
  return Object.keys(roles).map((tip) => ({ tip }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tip } = await params;
  const role = roles[tip];
  if (!role) return {};
  const title = `${formDefs[role].title} | ${brand}`;
  const url = `/kayit/${tip}`;
  return { title, alternates: { canonical: url }, openGraph: openGraph({ url, title }) };
}

export default async function Page({ params }: Props) {
  const { tip } = await params;
  const role = roles[tip];
  if (!role) notFound();
  const def = formDefs[role];
  return (
    <>
      <div className="relative isolate overflow-hidden border-b border-white/10 bg-black">
        <span aria-hidden="true" className="orb -top-32 right-0 -z-10 size-80 bg-pink" />
        <span aria-hidden="true" className="orb -bottom-40 -left-20 -z-10 size-80 bg-cyan" />
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h1 className="split font-display text-5xl leading-[1.08] uppercase md:text-8xl">{def.title}</h1>
          <p className="mt-4 text-white/80">{def.intro} Bu form TikTok’a değil, ajansımıza gönderilir.</p>
        </div>
      </div>
      <ApplicationForm key={role} role={role} />
    </>
  );
}
