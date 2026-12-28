"use client";

import { useState } from "react";
import { route, type Role } from "@/content/site";

export function RouteMap() {
  const [role, setRole] = useState<Role>("brand");
  return (
    <section id="rota" className="mx-auto max-w-4xl px-5 py-24">
      <h2 className="font-display text-5xl leading-[1.08] uppercase md:text-7xl">Kayıttan ilk satışa rota</h2>
      <p className="mt-4 max-w-xl text-white/75">Başvurunun ardından seni ne bekliyor? Beş durakta özetledik. Süre ve sonuç; pazara, ürüne ve platform onaylarına göre değişir.</p>
      <div role="group" aria-label="Rota türü" className="mt-7 inline-flex rounded-full border border-white/20 bg-white/5 p-1">
        {(["brand", "creator"] as const).map((r) => (
          <button key={r} type="button" aria-pressed={role === r} onClick={() => setRole(r)} className="cursor-pointer rounded-full px-5 py-2.5 font-extrabold transition-colors hover:text-cyan aria-pressed:bg-white aria-pressed:text-night">
            {r === "brand" ? "Marka rotası" : "Creator rotası"}
          </button>
        ))}
      </div>
      <ol className="relative mt-12 grid gap-8 before:absolute before:top-2 before:bottom-2 before:left-6 before:w-0.5 before:bg-linear-to-b before:from-cyan before:to-pink md:before:left-1/2 md:before:-ml-0.5">
        {route[role].map((stop, i) => (
          <li key={`${role}-${i}`} className="reveal relative grid grid-cols-[3rem_1fr] gap-4 md:grid-cols-[1fr_3rem_1fr]">
            <span aria-hidden="true" className="relative z-10 grid size-12 place-items-center rounded-full bg-night font-display text-2xl shadow-[-3px_0_0_var(--color-cyan),3px_0_0_var(--color-pink)] md:col-start-2 md:row-start-1">{i + 1}</span>
            <div className={`lift rounded-2xl p-6 md:row-start-1 ${i % 2 ? "md:col-start-3" : "md:col-start-1"}`}>
              <h3 className="font-display text-2xl tracking-wide uppercase">{stop.title}</h3>
              <p className="mt-2 text-sm text-white/75">{stop.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
