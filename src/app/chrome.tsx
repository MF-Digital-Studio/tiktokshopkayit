import Link from "next/link";
import { brand, disclaimer, domain, rolePath } from "@/content/site";
import { controller } from "@/content/legal";
import { CookieSettingsLink } from "./consent";

const link = "font-bold underline-offset-8 decoration-2 decoration-pink transition-colors hover:text-cyan hover:underline";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/15 bg-night">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 sm:gap-3 sm:px-5">
        <Link href="/" className="flex items-center gap-2.5 font-display text-base uppercase sm:text-xl sm:tracking-wide">
          <span aria-hidden="true" className="grid size-8 place-items-center bg-pink text-sm text-night shadow-[-4px_4px_0_var(--color-cyan)]">✓</span>
          {brand}
        </Link>
        <nav aria-label="Ana menü" className="flex items-center gap-3 text-sm sm:gap-5">
          <Link href="/#rota" className={`${link} hidden sm:inline`}>Rota</Link>
          <Link href="/rehber" className={link}>Rehber</Link>
          <Link href="/#sss" className={`${link} hidden sm:inline`}>SSS</Link>
          <Link href="/#basla" className="btn-fill px-4 py-2 font-display text-base uppercase sm:px-6">Başvur</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-white bg-night">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-10">
          <p className="max-w-4xl font-display text-6xl leading-[1.15] uppercase md:text-8xl">Sıradaki kayıt seninki olsun.</p>
          <div className="flex flex-wrap gap-3">
            <Link href={rolePath.brand} className="bg-paper px-7 py-4 font-display text-xl text-night uppercase transition-colors hover:bg-cyan">Marka başvurusu</Link>
            <Link href={rolePath.creator} className="btn-fill px-7 py-4 font-display text-xl uppercase">Creator başvurusu</Link>
          </div>
        </div>
        <p className="mt-6 max-w-2xl text-sm text-white/70">{disclaimer}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <span className="font-extrabold">{domain}</span>
          <span>{controller.name}</span>
          <a href={`mailto:${controller.contactEmail}`} className={link}>{controller.contactEmail}</a>
          <Link href="/gizlilik" className={link}>Gizlilik ve aydınlatma</Link>
          <CookieSettingsLink />
        </div>
      </div>
    </footer>
  );
}
