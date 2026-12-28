"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { formCopy, formDefs } from "@/content/forms";
import type { Role } from "@/content/site";
import { submitApplication, type FormState } from "./actions";
import { Card, type CardData } from "./card";
import { NAME_KEY } from "./draft";
import { FormField } from "./fields";

const initialState: FormState = { status: "idle" };

const NEXT_STEPS = [
  "Başvurunu inceliyoruz.",
  "Sana e-postayla dönüyoruz.",
  "Birlikte ilk adımı planlıyoruz.",
];

export function ApplicationForm({ role }: { role: Role }) {
  const def = formDefs[role];
  const [state, formAction, pending] = useActionState(submitApplication, initialState);
  const [card, setCard] = useState<CardData>({ role, progress: 0 });
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const done = state.status === "success";

  function refreshCard() {
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const fields = def.sections.flatMap((s) => s.fields).filter((f) => !f.optional);
    const filled = fields.filter((f) => text(f.name) !== "").length;
    setCard({
      role,
      name: [text("name"), text("surname")].filter(Boolean).join(" "),
      detail: role === "brand" ? text("brand") : text("tiktok"),
      tags: data.getAll("category").map(String),
      progress: Math.round((filled / fields.length) * 100),
    });
  }

  useEffect(() => {
    let name = "";
    try {
      name = sessionStorage.getItem(NAME_KEY) ?? "";
    } catch {}
    const input = formRef.current?.elements.namedItem("name");
    if (name && input instanceof HTMLInputElement && !input.value) {
      input.value = name;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }, []);

  useEffect(() => {
    if (!done) return;
    // Gönder düğmesi aşağıda; onay ekranı baştan görünsün.
    statusRef.current?.scrollIntoView({ block: "center" });
    statusRef.current?.focus({ preventScroll: true });
  }, [done]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const data = new FormData(e.currentTarget);
    // useActionState'e elle veri veriyoruz; böylece hata olursa yazılanlar silinmez.
    startTransition(() => formAction(data));
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
      <div>
        {done && (
          <div ref={statusRef} tabIndex={-1} role="status" className="rounded-3xl border border-white/15 bg-surface p-8">
            <h2 className="split font-display text-5xl uppercase">{formCopy.successTitle}</h2>
            <p className="mt-3 text-lg">{formCopy.successText}</p>
            <ol className="mt-5 grid gap-2">
              {NEXT_STEPS.map((text, i) => (
                <li key={text} className="flex items-center gap-3 text-sm font-medium">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-cyan text-xs font-extrabold text-night">{i + 1}</span>
                  {text}
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={() => window.location.reload()} className="cursor-pointer rounded-xl border border-white/30 px-5 py-2 font-bold transition-colors hover:border-cyan hover:text-cyan">{formCopy.again}</button>
              <Link href="/" className="rounded-xl bg-white px-5 py-2.5 font-extrabold text-night transition-colors hover:bg-cyan">{formCopy.close}</Link>
              <Link href="/rehber" className="rounded-xl border border-white/30 px-5 py-2 font-bold transition-colors hover:border-cyan hover:text-cyan">Bu arada rehbere göz at</Link>
            </div>
          </div>
        )}

        <form ref={formRef} method="post" hidden={done} onSubmit={onSubmit} onInput={refreshCard} onChange={refreshCard}>
          <input type="hidden" name="type" value={role} />
          <div className="sr-only" aria-hidden="true">
            <label>
              Bu alanı boş bırak
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <p className="mb-6 text-xs text-white/60">
            <span aria-hidden="true">*</span> işaretli alanlar zorunludur.
          </p>

          <div className="grid gap-10">
            {def.sections.map((section, i) => (
              <div key={section.title ?? i}>
                {section.title && (
                  <>
                    <h2 className="flex items-center gap-3 font-display text-3xl tracking-wide uppercase">
                      <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-lg bg-night text-lg shadow-[-3px_0_0_var(--color-cyan),3px_0_0_var(--color-pink)]">{i + 1}</span>
                      {section.title}
                    </h2>
                    {section.note && <p className="mt-2 text-sm text-white/70">{section.note}</p>}
                  </>
                )}
                <div className={`mt-5 grid gap-5 ${section.compact ? "grid-cols-2" : "md:grid-cols-2"}`}>
                  {section.fields.map((field) => (
                    <FormField key={field.name} field={field} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            {def.requireNotice ? (
              <label className="flex max-w-lg cursor-pointer items-start gap-3 text-sm">
                <input type="checkbox" name="notice" required className="mt-0.5 size-6 shrink-0 accent-pink" />
                <span>
                  <a href="/gizlilik" target="_blank" rel="noopener" className="font-bold text-cyan underline">Aydınlatma metnini</a> okudum. Bilgilerimin başvurumu değerlendirmek ve iş birliğini planlamak için işleneceğini biliyorum. *
                </span>
              </label>
            ) : (
              <p className="max-w-lg text-sm">
                Bilgilerin yalnızca başvurunu değerlendirmek için işlenir.{" "}
                <a href="/gizlilik" target="_blank" rel="noopener" className="font-bold text-cyan underline">Aydınlatma metnini</a> okuyabilirsin.
              </p>
            )}
          </div>

          {state.status === "error" && (
            <p role="alert" className="mt-5 rounded-xl border border-pink bg-pink/15 px-4 py-2 font-bold">{state.message}</p>
          )}

          <button type="submit" aria-disabled={pending} className="btn-pop mt-8 cursor-pointer rounded-xl bg-pink px-10 py-3.5 font-display text-2xl uppercase">
            {pending ? formCopy.sending : formCopy.submit}
          </button>
        </form>
      </div>

      <aside className="flex justify-center">
        <div className="w-full max-w-sm lg:sticky lg:top-28 lg:self-start">
          <Card {...card} progress={done ? 100 : card.progress} stamped={done} />
        </div>
      </aside>
    </div>
  );
}
