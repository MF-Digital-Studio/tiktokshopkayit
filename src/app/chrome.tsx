import Link from "next/link";
import { brand, disclaimer, domain, rolePath } from "@/content/site";
import { controller } from "@/content/legal";
import { CookieSettingsLink } from "./consent";

const link = "font-medium underline-offset-8 decoration-2 decoration-sun hover:underline";

export function SiteHeader() {
  return (
    <header className="bg-cobalt text-cream">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-base font-extrabold sm:text-lg">
          <span aria-hidden="true" className="grid h-7 w-10 -rotate-6 place-items-center rounded-md bg-sun text-xs text-ink">✓</span>
          {brand}
        </Link>
        <nav aria-label="Ana menü" className="flex items-center gap-4 text-sm sm:gap-5">
          <Link href="/#rota" className={`${link} hidden sm:inline`}>Rota</Link>
          <Link href="/rehber" className={link}>Rehber</Link>
          <Link href="/#sss" className={`${link} hidden sm:inline`}>SSS</Link>
          <Link href="/#basla" className="rounded-full bg-tangerine px-4 py-2 font-bold text-ink hover:bg-sun">Başvur</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-cream/20 pb-8">
          <p className="font-display text-3xl font-extrabold md:text-4xl">Sıradaki kayıt seninki olsun.</p>
          <div className="flex flex-wrap gap-3">
            <Link href={rolePath.brand} className="rounded-full bg-sun px-5 py-2.5 font-bold text-ink">Marka başvurusu</Link>
            <Link href={rolePath.creator} className="rounded-full bg-tangerine px-5 py-2.5 font-bold text-ink">Creator başvurusu</Link>
          </div>
        </div>
        <p className="mt-6 max-w-2xl text-sm text-cream/80">{disclaimer}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <span className="font-mono">{domain}</span>
          <span>{controller.name}</span>
          <a href={`mailto:${controller.contactEmail}`} className={link}>{controller.contactEmail}</a>
          <Link href="/gizlilik" className={link}>Gizlilik ve aydınlatma</Link>
          <CookieSettingsLink />
        </div>
      </div>
    </footer>
  );
}
