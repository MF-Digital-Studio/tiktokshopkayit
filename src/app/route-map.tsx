"use client";

import { useState } from "react";
import { route, type Role } from "@/content/site";

export function RouteMap() {
  const [role, setRole] = useState<Role>("brand");
  return (
    <section id="rota" className="mx-auto max-w-4xl px-5 py-20">
      <h2 className="font-display text-4xl font-extrabold md:text-5xl">Kayıttan ilk satışa rota</h2>
      <p className="mt-3 max-w-xl">Başvurunun ardından seni ne bekliyor? Beş durakta özetledik. Süre ve sonuç; pazara, ürüne ve platform onaylarına göre değişir.</p>
      <div role="group" aria-label="Rota türü" className="mt-6 inline-flex rounded-full border-2 border-ink p-1">
        {(["brand", "creator"] as const).map((r) => (
          <button key={r} type="button" aria-pressed={role === r} onClick={() => setRole(r)} className="cursor-pointer rounded-full px-5 py-2 font-bold aria-pressed:bg-ink aria-pressed:text-cream">
            {r === "brand" ? "Marka rotası" : "Creator rotası"}
          </button>
        ))}
      </div>
      <ol className="relative mt-12 grid gap-8 before:absolute before:top-2 before:bottom-2 before:left-6 before:border-l-4 before:border-dashed before:border-cobalt md:before:left-1/2 md:before:-ml-0.5">
        {route[role].map((stop, i) => (
          <li key={`${role}-${i}`} className="reveal relative grid grid-cols-[3rem_1fr] gap-4 md:grid-cols-[1fr_3rem_1fr]">
            <span aria-hidden="true" className="relative z-10 grid size-12 place-items-center rounded-full border-2 border-ink bg-sun font-mono font-bold md:col-start-2 md:row-start-1">{i + 1}</span>
            <div className={`rounded-2xl border-2 border-ink bg-white p-5 shadow-[5px_5px_0_var(--color-cobalt)] md:row-start-1 ${i % 2 ? "md:col-start-3" : "md:col-start-1"}`}>
              <h3 className="font-display text-xl font-extrabold">{stop.title}</h3>
              <p className="mt-1.5 text-sm">{stop.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
