"use client";

import { useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Field } from "./Field";
import { assembleDocument } from "@/lib/assemble";
import { isFieldRequired, isFieldVisible } from "@/lib/condition";
import { isEmptyValue } from "@/lib/values";
import type { FieldValue, FieldValues, LoadedTemplate } from "@/lib/types";

const btnPrimary =
  "rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700";
const btnSecondary =
  "rounded-md border border-black/15 px-3 py-1.5 text-sm font-medium hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10";
const btnStrong =
  "rounded-md bg-black px-3 py-1.5 text-sm font-medium text-white hover:bg-black/80 dark:bg-white dark:text-black dark:hover:bg-white/90";

export function DraftBuilder({ template }: { template: LoadedTemplate }) {
  const { manifest, example } = template;
  const [values, setValues] = useState<FieldValues>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const setValue = (key: string, value: FieldValue) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setTouched((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };
  const markTouched = (key: string) =>
    setTouched((prev) => (prev[key] ? prev : { ...prev, [key]: true }));

  const visibleFields = useMemo(
    () => manifest.fields.filter((f) => isFieldVisible(f, values)),
    [manifest.fields, values],
  );

  // Validation: required (incl. reveal-gated fields, once visible) + integer range.
  const errors = useMemo(() => {
    const out: Record<string, string> = {};
    for (const f of visibleFields) {
      const v = values[f.key];
      if (isEmptyValue(v)) {
        if (isFieldRequired(f)) out[f.key] = "Required";
        continue;
      }
      if (f.type === "integer") {
        const n = Number(v);
        if (!Number.isInteger(n)) out[f.key] = "Enter a whole number";
        else if (f.validation?.min != null && n < f.validation.min)
          out[f.key] = `Must be at least ${f.validation.min}`;
        else if (f.validation?.max != null && n > f.validation.max)
          out[f.key] = `Must be at most ${f.validation.max}`;
      }
    }
    return out;
  }, [visibleFields, values]);

  const missingRequired = visibleFields.filter(
    (f) => isFieldRequired(f) && isEmptyValue(values[f.key]),
  ).length;
  const invalidCount = Object.keys(errors).filter((k) => errors[k] !== "Required").length;

  const groups = useMemo(
    () =>
      manifest.field_groups
        .map((group) => ({ group, fields: visibleFields.filter((f) => f.group === group) }))
        .filter((g) => g.fields.length > 0),
    [manifest.field_groups, visibleFields],
  );

  const markdown = useMemo(() => assembleDocument(template, values), [template, values]);

  const hasFreeText = manifest.fields.some(
    (f) => f.editability === "free" && !isEmptyValue(values[f.key]),
  );

  const download = () => {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${manifest.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copy = async () => {
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const loadExample = () => {
    if (example) setValues(example);
  };
  const reset = () => {
    setValues({});
    setTouched({});
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Form */}
      <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
        <div className="flex flex-wrap items-center gap-3">
          {example && (
            <button type="button" onClick={loadExample} className={btnPrimary}>
              Load example
            </button>
          )}
          <button type="button" onClick={reset} className={btnSecondary}>
            Reset
          </button>
        </div>

        {groups.map(({ group, fields }) => (
          <fieldset key={group} className="flex flex-col gap-4">
            <legend className="mb-1 text-xs font-semibold uppercase tracking-wide text-black/50 dark:text-white/50">
              {group}
            </legend>
            {fields.map((f) => (
              <Field
                key={f.key}
                field={f}
                value={values[f.key] ?? null}
                required={isFieldRequired(f)}
                error={touched[f.key] ? errors[f.key] : undefined}
                onChange={setValue}
                onBlur={markTouched}
              />
            ))}
          </fieldset>
        ))}
      </form>

      {/* Preview */}
      <div className="lg:sticky lg:top-6 lg:self-start">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm">
            {missingRequired > 0 ? (
              <span className="text-black/60 dark:text-white/60">
                {missingRequired} required field{missingRequired === 1 ? "" : "s"} left
              </span>
            ) : invalidCount > 0 ? (
              <span className="text-red-600 dark:text-red-400">
                {invalidCount} field{invalidCount === 1 ? "" : "s"} to fix
              </span>
            ) : (
              <span className="text-green-700 dark:text-green-400">Ready to export</span>
            )}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={copy} className={btnSecondary}>
              {copied ? "Copied" : "Copy"}
            </button>
            <button type="button" onClick={download} className={btnStrong}>
              Download .md
            </button>
          </div>
        </div>

        {hasFreeText && (
          <p className="mb-3 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300">
            This draft includes free-text modifications, which are flagged for human / legal review.
          </p>
        )}

        <div className="doc max-h-[75vh] overflow-auto rounded-lg border border-black/10 bg-white p-6 shadow-sm dark:border-white/15 dark:bg-white/[0.03]">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
