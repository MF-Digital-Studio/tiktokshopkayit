import Link from "next/link";
import { brand, disclaimer, domain, rolePath } from "@/content/site";
import { controller } from "@/content/legal";
import { CookieSettingsLink } from "./consent";

const link = "font-bold underline-offset-8 decoration-2 decoration-pink transition-colors hover:text-cyan hover:underline";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night/75 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 sm:gap-3 sm:px-5">
        <Link href="/" className="flex items-center gap-2.5 split-hover font-display text-base uppercase sm:text-xl sm:tracking-wide">
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-night text-sm text-white shadow-[-3px_0_0_var(--color-cyan),3px_0_0_var(--color-pink)]">✓</span>
          {brand}
        </Link>
        <nav aria-label="Ana menü" className="flex items-center gap-3 text-sm sm:gap-5">
          <Link href="/#rota" className={`${link} hidden sm:inline`}>Rota</Link>
          <Link href="/rehber" className={link}>Rehber</Link>
          <Link href="/#sss" className={`${link} hidden sm:inline`}>SSS</Link>
          <Link href="/#basla" className="rounded-full bg-white px-3.5 py-2 font-extrabold text-night sm:px-5 transition-colors hover:bg-pink hover:text-white">Başvur</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-10">
          <p className="split-hover max-w-3xl font-display text-5xl leading-[1.05] uppercase md:text-7xl">Sıradaki kayıt seninki olsun.</p>
          <div className="flex flex-wrap gap-3">
            <Link href={rolePath.brand} className="rounded-xl bg-cyan px-6 py-3 font-extrabold text-night transition-transform hover:-translate-y-1">Marka başvurusu</Link>
            <Link href={rolePath.creator} className="rounded-xl bg-pink px-6 py-3 text-lg font-extrabold transition-transform hover:-translate-y-1">Creator başvurusu</Link>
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
