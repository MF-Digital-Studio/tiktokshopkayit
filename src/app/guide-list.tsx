import Link from "next/link";
import { guides, roleName } from "@/content/site";

export function GuideList({ except }: { except?: string }) {
  return (
    <ul className="border-t-2 border-white">
      {guides.filter((g) => g.slug !== except).map((g) => (
        <li key={g.slug} className="border-b border-white/25">
          <Link href={`/rehber/${g.slug}`} className="row-fill group grid items-center gap-3 px-2 py-7 md:grid-cols-[8rem_1fr_auto]">
            <span className="text-sm font-extrabold tracking-[0.2em] uppercase opacity-60">{roleName[g.role]}</span>
            <span>
              <span className="block font-display text-3xl uppercase">{g.title}</span>
              <span className="mt-1 block opacity-75">{g.text}</span>
            </span>
            <span aria-hidden="true" className="hidden font-display text-5xl transition-transform group-hover:translate-x-3 md:block">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
