"use client";

import type { PointerEvent } from "react";
import { domain, roleName, type Role } from "@/content/site";

export type CardData = {
  role: Role;
  name?: string;
  detail?: string;
  tags?: string[];
  /** 0–100 */
  progress: number;
  stamped?: boolean;
};

function tilt(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg)`;
  el.style.setProperty("--mx", `${x * 100}%`);
  el.style.setProperty("--my", `${y * 100}%`);
}

/** Form doldukça canlanan kayıt kartı. */
export function Card({ role, name, detail, tags = [], progress, stamped }: CardData) {
  const brand = role === "brand";
  return (
    <div
      onPointerMove={tilt}
      onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
      className={`relative w-full max-w-sm overflow-hidden rounded-3xl border border-white/20 bg-surface/90 p-6 backdrop-blur-md transition-[transform,box-shadow] duration-200 ease-out ${brand ? "shadow-[-10px_10px_0_var(--color-cyan),10px_-10px_0_var(--color-pink)]" : "shadow-[-10px_10px_0_var(--color-pink),10px_-10px_0_var(--color-cyan)]"}`}
    >
      <div aria-hidden="true" className="card-shine pointer-events-none absolute inset-0" />
      <div className="relative">
        <div className="flex items-center justify-between text-xs font-extrabold tracking-widest uppercase">
          <span>Başvuru kartı</span>
          <span className={`rounded-full px-3 py-1 text-night ${brand ? "bg-cyan" : "bg-pink"}`}>{roleName[role]}</span>
        </div>
        <p className="mt-8 truncate font-display text-4xl leading-tight uppercase">{name || "Adın burada"}</p>
        <p className="mt-1 truncate text-sm font-medium text-white/70">{detail || (brand ? "Markanın adı" : "@kullaniciadi")}</p>
        <div className="mt-4 flex h-14 flex-wrap content-start gap-1.5 overflow-hidden">
          {tags.length ? (
            tags.slice(0, 4).map((t) => (
              <span key={t} className="rounded-full border border-white/40 px-2.5 py-0.5 text-xs font-bold">{t}</span>
            ))
          ) : (
            <span className="rounded-full border border-dashed border-white/40 px-2.5 py-0.5 text-xs">Kategorin</span>
          )}
          {tags.length > 4 && <span className="text-xs font-bold">+{tags.length - 4}</span>}
        </div>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label="Kayıt doluluğu" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full bg-linear-to-r from-cyan to-pink transition-[width] duration-300" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-4 flex items-end justify-between gap-4">
          <span aria-hidden="true" className="barcode h-8 w-28" />
          <span className="text-[0.65rem] text-white/60">{domain}</span>
        </div>
      </div>
      {stamped && (
        <span className="stamp absolute top-1/2 left-1/2 -mt-7 -ml-28 w-56 rounded-xl border-4 border-cyan bg-night/95 py-2 text-center font-display text-3xl text-cyan uppercase">
          Alındı
        </span>
      )}
    </div>
  );
}
