"use client";

import Link from "next/link";
import { useState } from "react";
import { hero, rolePath, type Role } from "@/content/site";
import { Card } from "./card";
import { NAME_KEY } from "./draft";

/** public/ altındaki arka plan videosu. Mixkit #50422, Mixkit Stock Video Free License. */
const HERO_VIDEO = "/video/hero.mp4";

export function Hero() {
  const [role, setRole] = useState<Role>("brand");
  const [name, setName] = useState("");

  return (
    <section id="basla" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <video src={HERO_VIDEO} autoPlay muted loop playsInline className="size-full object-cover motion-reduce:hidden" />
        <span className="absolute inset-0 bg-night/60" />
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-10 pb-20 lg:pt-12">
        <h1 className="font-display text-[clamp(3.4rem,9vw,7rem)] leading-[1.18] uppercase">
          {hero.title[0]}
          <br />
          <span className="slab">{hero.title[1]}</span>
        </h1>

        <div className="mt-8 grid items-start gap-14 lg:grid-cols-[1fr_22rem]">
          <div>
            <p className="max-w-xl text-xl leading-snug font-medium">{hero.text}</p>

            <div role="group" aria-label="Kayıt türü" className="mt-7 flex gap-8">
              {(["brand", "creator"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={role === r}
                  onClick={() => setRole(r)}
                  className="cursor-pointer border-b-[6px] border-transparent pb-1 font-display text-3xl text-white/55 uppercase transition-colors hover:text-white aria-pressed:border-pink aria-pressed:text-white"
                >
                  {r === "brand" ? "Markayım" : "Creator’ım"}
                </button>
              ))}
            </div>
            <div className="mt-6 flex max-w-xl flex-col sm:flex-row">
              <label className="flex-1">
                <span className="sr-only">Adını yaz</span>
                <input
                  value={name}
                  maxLength={80}
                  placeholder="Adını yaz"
                  autoComplete="given-name"
                  autoCapitalize="words"
                  onChange={(e) => setName(e.target.value)}
                  className="h-16 w-full bg-paper px-5 text-lg font-semibold text-night placeholder:text-night/45"
                />
              </label>
              <Link
                href={rolePath[role]}
                onClick={() => {
                  try {
                    sessionStorage.setItem(NAME_KEY, name.trim());
                  } catch {}
                }}
                className="btn-fill grid h-16 place-items-center px-8 font-display text-2xl whitespace-nowrap uppercase"
              >
                Devam et →
              </Link>
            </div>
            <p className="mt-4 text-sm text-white/75">Bağımsız ajans sitesidir, TikTok’un resmî sitesi değildir.</p>
          </div>
          <div className="flex justify-center">
            <Card role={role} name={name} progress={name.trim() ? 20 : 4} />
          </div>
        </div>
      </div>
    </section>
  );
}
