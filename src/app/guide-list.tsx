import Link from "next/link";
import { guides, roleName } from "@/content/site";

export function GuideList({ except }: { except?: string }) {
  return (
    <ul className="grid gap-4">
      {guides.filter((g) => g.slug !== except).map((g) => (
        <li key={g.slug}>
          <Link href={`/rehber/${g.slug}`} className="lift group grid items-center gap-3 rounded-2xl p-6 md:grid-cols-[7rem_1fr_auto]">
            <span className="w-fit rounded-full bg-cyan px-3 py-1 text-xs font-extrabold text-night uppercase">{roleName[g.role]}</span>
            <span>
              <span className="block font-display text-2xl tracking-wide uppercase transition-colors group-hover:text-cyan">{g.title}</span>
              <span className="block text-sm text-white/70">{g.text}</span>
            </span>
            <span aria-hidden="true" className="hidden text-3xl text-pink transition-transform group-hover:translate-x-2 md:block">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
