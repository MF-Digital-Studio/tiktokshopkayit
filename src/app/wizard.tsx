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

export function Wizard({ role }: { role: Role }) {
  const def = formDefs[role];
  const last = def.sections.length - 1;
  const [state, formAction, pending] = useActionState(submitApplication, initialState);
  const [step, setStep] = useState(0);
  const [card, setCard] = useState<CardData>({ role, progress: 0 });
  const formRef = useRef<HTMLFormElement>(null);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const moved = useRef(false);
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
    if (moved.current) titleRefs.current[step]?.focus();
  }, [step]);

  function go(next: number) {
    moved.current = true;
    setStep(next);
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    const current = form.querySelector(`[data-step="${step}"]`);
    const invalid = [...(current?.querySelectorAll<HTMLInputElement>("input, select, textarea") ?? [])].find((el) => !el.checkValidity());
    if (invalid) {
      invalid.reportValidity();
      return;
    }
    if (step < last) return go(step + 1);
    const data = new FormData(form);
    // useActionState'e elle veri veriyoruz; böylece hata olursa yazılanlar silinmez.
    startTransition(() => formAction(data));
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
      <div>
        {done && (
          <div role="status" className="rounded-3xl border-2 border-ink bg-white p-8">
            <h2 className="font-display text-4xl font-extrabold">{formCopy.successTitle}</h2>
            <p className="mt-3 text-lg">{formCopy.successText}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/" className="rounded-full bg-cobalt px-5 py-2.5 font-bold text-cream">{formCopy.close}</Link>
              <Link href="/rehber" className="rounded-full border-2 border-ink px-5 py-2 font-bold">Bu arada rehbere göz at</Link>
            </div>
          </div>
        )}

        <form ref={formRef} method="post" noValidate hidden={done} onSubmit={onSubmit} onInput={refreshCard} onChange={refreshCard}>
          <input type="hidden" name="type" value={role} />
          <div className="sr-only" aria-hidden="true">
            <label>
              Bu alanı boş bırak
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <ol className="mb-8 flex gap-2" aria-label="Adımlar">
            {def.sections.map((s, i) => (
              <li key={s.title} className="flex-1" aria-current={i === step ? "step" : undefined}>
                <span className={`block h-2 rounded-full ${i <= step ? "bg-cobalt" : "bg-ink/15"}`} />
                <span className="sr-only">{s.title}</span>
              </li>
            ))}
          </ol>

          {def.sections.map((section, i) => (
            <div key={section.title} data-step={i} hidden={i !== step} className="step-in">
              <p className="font-mono text-xs font-bold tracking-widest text-cobalt uppercase">Adım {i + 1} / {last + 1}</p>
              <h2 ref={(el) => { titleRefs.current[i] = el; }} tabIndex={-1} className="mt-1 font-display text-3xl font-extrabold outline-none">
                {section.title}
              </h2>
              {section.note && <p className="mt-1.5 text-sm">{section.note}</p>}
              <div className={`mt-6 grid gap-5 ${section.compact ? "grid-cols-2" : "md:grid-cols-2"}`}>
                {section.fields.map((field) => (
                  <FormField key={field.name} field={field} />
                ))}
              </div>
              {i === last && (
                <div className="mt-6">
                  {def.requireNotice ? (
                    <label className="flex max-w-lg cursor-pointer items-start gap-3 text-sm">
                      <input type="checkbox" name="notice" required className="mt-0.5 size-6 shrink-0 accent-cobalt" />
                      <span>
                        <a href="/gizlilik" target="_blank" rel="noopener" className="font-bold underline">Aydınlatma metnini</a> okudum. Bilgilerimin başvurumu değerlendirmek ve iş birliğini planlamak için işleneceğini biliyorum. *
                      </span>
                    </label>
                  ) : (
                    <p className="max-w-lg text-sm">
                      Bilgilerin yalnızca başvurunu değerlendirmek için işlenir.{" "}
                      <a href="/gizlilik" target="_blank" rel="noopener" className="font-bold underline">Aydınlatma metnini</a> okuyabilirsin.
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}

          {state.status === "error" && (
            <p role="alert" className="mt-5 rounded-xl border-2 border-ink bg-tangerine px-4 py-2 font-bold">{state.message}</p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {step > 0 && (
              <button type="button" onClick={() => go(step - 1)} className="cursor-pointer rounded-full border-2 border-ink px-5 py-2.5 font-bold">← {formCopy.back}</button>
            )}
            <button type="submit" aria-disabled={pending} className="cursor-pointer rounded-full border-2 border-ink bg-tangerine px-7 py-3 font-display text-lg font-extrabold shadow-[4px_4px_0_var(--color-ink)]">
              {step < last ? `${formCopy.next} →` : pending ? formCopy.sending : formCopy.submit}
            </button>
          </div>
        </form>
      </div>

      <aside className="flex justify-center">
        <div className="w-full max-w-sm lg:sticky lg:top-8 lg:self-start">
          <Card {...card} progress={done ? 100 : card.progress} stamped={done} />
        </div>
      </aside>
    </div>
  );
}
