"use client";

import Link from "next/link";
import { useState } from "react";
import { hero, rolePath, type Role } from "@/content/site";
import { Card } from "./card";
import { NAME_KEY } from "./draft";

/** public/ altındaki arka plan videosu; yoksa yalnızca ışıklar görünür. */
const HERO_VIDEO: string | null = "/video/hero.mp4"; // Mixkit #50422, Mixkit Stock Video Free License

export function Hero() {
  const [role, setRole] = useState<Role>("brand");
  const [name, setName] = useState("");

  return (
    <section id="basla" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {HERO_VIDEO && (
          <video src={HERO_VIDEO} autoPlay muted loop playsInline className="size-full object-cover opacity-45 motion-reduce:hidden" />
        )}
        <span className="orb top-[-8rem] left-[-6rem] size-[26rem] bg-cyan" />
        <span className="orb right-[-6rem] bottom-[-10rem] size-[30rem] bg-pink [animation-delay:-7s]" />
        <span className="absolute inset-0 bg-linear-to-r from-night via-night/70 to-night/20" />
        <span className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-night to-transparent" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-12 pb-24 lg:grid-cols-[1.25fr_1fr] lg:pt-14">
        <div className="rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-bold tracking-widest uppercase">
            <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-pink" />
            {hero.eyebrow}
          </p>
          <h1 className="mt-6 font-display text-[clamp(3.2rem,11vw,6.4rem)] leading-[1.14] uppercase">
            {hero.title[0]}
            <span className="split block">{hero.title[1]}</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-white/85">{hero.text}</p>

          <div className="mt-8 max-w-md">
            <div role="group" aria-label="Kayıt türü" className="inline-flex rounded-full border border-white/20 bg-white/5 p-1">
              {(["brand", "creator"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={role === r}
                  onClick={() => setRole(r)}
                  className="cursor-pointer rounded-full px-6 py-2.5 font-extrabold transition-colors hover:text-cyan aria-pressed:bg-white aria-pressed:text-night"
                >
                  {r === "brand" ? "Markayım" : "Creator’ım"}
                </button>
              ))}
            </div>
            <label className="mt-4 block text-sm font-bold">
              Kartına adını yaz
              <input
                value={name}
                maxLength={80}
                autoComplete="given-name"
                autoCapitalize="words"
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 block h-13 w-full rounded-xl border border-white/20 bg-white/10 px-4 text-base backdrop-blur-sm transition-colors hover:border-white/40 focus:border-cyan"
              />
            </label>
            <Link
              href={rolePath[role]}
              onClick={() => {
                try {
                  sessionStorage.setItem(NAME_KEY, name.trim());
                } catch {}
              }}
              className="btn-pop group mt-6 inline-flex items-center gap-3 rounded-xl bg-pink px-8 py-4 font-display text-2xl uppercase"
            >
              Kayda devam et
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1.5">→</span>
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/70">Bağımsız ajans sitesidir, TikTok’un resmî sitesi değildir.</p>
        </div>
        <div className="float flex justify-center lg:rotate-3">
          <Card role={role} name={name} progress={name.trim() ? 20 : 4} />
        </div>
      </div>
    </section>
  );
}
