"use client";

import Link from "next/link";
import { useState } from "react";
import { hero, rolePath, type Role } from "@/content/site";
import { Card } from "./card";
import { NAME_KEY } from "./draft";

export function Hero() {
  const [role, setRole] = useState<Role>("brand");
  const [name, setName] = useState("");

  return (
    <section id="basla" className="grid-paper overflow-hidden bg-cobalt text-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-10 pb-20 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="font-mono text-sm font-bold tracking-widest text-sun uppercase">{hero.eyebrow}</p>
          <h1 className="mt-4 font-display text-[clamp(2.8rem,8vw,5.5rem)] leading-[0.95] font-extrabold">
            {hero.title[0]}
            <span className="block text-sun">{hero.title[1]}</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg">{hero.text}</p>
          <p className="mt-3 text-sm text-cream/80">Bağımsız ajans sitesidir, TikTok’un resmî sitesi değildir.</p>

          <div className="mt-8 max-w-md">
            <div role="group" aria-label="Kayıt türü" className="inline-flex rounded-full border-2 border-cream p-1">
              {(["brand", "creator"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={role === r}
                  onClick={() => setRole(r)}
                  className="cursor-pointer rounded-full px-5 py-2 font-bold aria-pressed:bg-cream aria-pressed:text-ink"
                >
                  {r === "brand" ? "Markayım" : "Creator’ım"}
                </button>
              ))}
            </div>
            <label className="mt-4 block text-sm font-medium">
              Kartına adını yaz
              <input
                value={name}
                maxLength={80}
                autoComplete="given-name"
                autoCapitalize="words"
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 block h-12 w-full rounded-xl border-2 border-ink bg-cream px-4 text-base text-ink"
              />
            </label>
            <Link
              href={rolePath[role]}
              onClick={() => {
                try {
                  sessionStorage.setItem(NAME_KEY, name.trim());
                } catch {}
              }}
              className="mt-4 inline-block rounded-full border-2 border-ink bg-tangerine px-7 py-3 font-display text-xl font-extrabold text-ink shadow-[5px_5px_0_var(--color-ink)] transition-transform hover:-translate-y-0.5"
            >
              Kayda devam et →
            </Link>
          </div>
        </div>
        <div className="float flex justify-center lg:rotate-3">
          <Card role={role} name={name} progress={name.trim() ? 20 : 4} />
        </div>
      </div>
    </section>
  );
}
