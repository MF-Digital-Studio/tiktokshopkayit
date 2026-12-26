import Link from "next/link";
import { guides, roleName } from "@/content/site";

export function GuideList({ except }: { except?: string }) {
  return (
    <ul className="grid gap-4">
      {guides.filter((g) => g.slug !== except).map((g) => (
        <li key={g.slug}>
          <Link href={`/rehber/${g.slug}`} className="group grid items-center gap-3 rounded-2xl border-2 border-ink bg-white p-5 text-ink hover:bg-sun md:grid-cols-[7rem_1fr_auto]">
            <span className="w-fit rounded-full bg-ink px-3 py-1 font-mono text-xs font-bold text-cream uppercase">{roleName[g.role]}</span>
            <span>
              <span className="block font-display text-xl font-extrabold">{g.title}</span>
              <span className="block text-sm">{g.text}</span>
            </span>
            <span aria-hidden="true" className="hidden text-2xl transition-transform group-hover:translate-x-1 md:block">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
