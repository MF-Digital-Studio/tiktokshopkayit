"use client";

import { useState } from "react";
import type { FieldDef } from "@/content/forms";

const control =
  "mt-1.5 block w-full min-w-0 rounded-xl border border-white/15 bg-surface px-3.5 text-base transition-colors placeholder:text-white/35 hover:border-white/35 focus:border-cyan";

function CategoryField({ field }: { field: FieldDef }) {
  const [count, setCount] = useState(0);
  return (
    <fieldset className="col-span-full" onChange={(e) => setCount(e.currentTarget.querySelectorAll("input:checked").length)}>
      <legend className="text-sm font-bold">
        {field.label}
        {!field.optional && <span aria-hidden="true"> *</span>}
      </legend>
      <p className="mt-1 text-xs text-white/60" aria-live="polite">
        {count ? `${count} kategori seçtin.` : "Birden fazla seçebilirsin."}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {field.options?.map((o, i) => (
          <label key={o} className="relative cursor-pointer">
            <input
              type="checkbox"
              name={field.name}
              value={o}
              // Hiç seçim yokken adım doğrulaması ilk kutuda durur.
              required={i === 0 && count === 0 && !field.optional}
              className="peer absolute inset-0 size-full cursor-pointer appearance-none"
            />
            <span className="pointer-events-none relative flex min-h-10 items-center rounded-full border border-white/15 bg-surface px-3.5 text-sm font-medium transition-colors peer-hover:border-cyan peer-checked:border-pink peer-checked:bg-pink/25 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cyan">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function FormField({ field }: { field: FieldDef }) {
  if (field.type === "multi") return <CategoryField field={field} />;

  const common = {
    name: field.name,
    required: !field.optional,
    maxLength: field.maxLength,
    placeholder: field.placeholder,
    autoComplete: field.autoComplete,
    autoCapitalize: field.autoCapitalize,
  };

  return (
    <label className={`flex min-w-0 flex-col justify-end text-sm font-bold ${field.half ? "" : "col-span-full"}`}>
      <span>
        {field.label}
        {!field.optional && <span aria-hidden="true"> *</span>}
      </span>
      {field.type === "select" ? (
        <select name={field.name} required={!field.optional} defaultValue="" className={`${control} h-12 font-normal`}>
          <option value="" disabled={!field.optional}>{field.placeholder}</option>
          {field.options?.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      ) : field.type === "textarea" ? (
        <textarea {...common} rows={3} className={`${control} min-h-24 resize-y py-2.5 font-normal`} />
      ) : (
        <input
          {...common}
          type={field.type === "number" ? "text" : field.type}
          inputMode={field.type === "number" ? "numeric" : field.inputMode}
          pattern={field.type === "number" ? "\\d[\\d.,\\s]*" : undefined}
          title={field.type === "number" ? "Yalnızca rakam yaz." : undefined}
          spellCheck={field.autoCapitalize === "none" ? false : undefined}
          className={`${control} h-12 appearance-none font-normal`}
        />
      )}
    </label>
  );
}
