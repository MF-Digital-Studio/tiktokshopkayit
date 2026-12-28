"use client";

import { useState } from "react";
import { route, type Role } from "@/content/site";

export function RouteMap() {
  const [role, setRole] = useState<Role>("brand");
  return (
    <section id="rota" className="mx-auto max-w-6xl px-5 py-24">
      <h2 className="font-display text-5xl leading-[1.15] uppercase md:text-7xl">Kayıttan ilk satışa rota</h2>
      <p className="mt-4 max-w-xl text-white/75">Başvurunun ardından seni ne bekliyor? Beş durakta özetledik. Süre ve sonuç; pazara, ürüne ve platform onaylarına göre değişir.</p>
      <div role="group" aria-label="Rota türü" className="mt-10 flex gap-8">
        {(["brand", "creator"] as const).map((r) => (
          <button key={r} type="button" aria-pressed={role === r} onClick={() => setRole(r)} className="cursor-pointer border-b-[6px] border-transparent pb-1 font-display text-2xl text-white/55 uppercase transition-colors hover:text-white aria-pressed:border-cyan aria-pressed:text-white md:text-3xl">
            {r === "brand" ? "Marka rotası" : "Creator rotası"}
          </button>
        ))}
      </div>
      <ol className="mt-8 border-t-2 border-white">
        {route[role].map((stop, i) => (
          <li key={`${role}-${i}`} className="reveal border-b border-white/25">
            <div className="row-fill grid grid-cols-[4rem_1fr] items-baseline gap-x-4 px-2 py-7 md:grid-cols-[9rem_1fr_1fr]">
              <span aria-hidden="true" className="font-display text-6xl text-pink md:text-8xl">{i + 1}</span>
              <h3 className="font-display text-3xl uppercase md:text-4xl">{stop.title}</h3>
              <p className="col-start-2 mt-2 text-base font-medium opacity-80 md:col-start-3 md:mt-0">{stop.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
