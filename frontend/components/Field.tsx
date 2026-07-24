"use client";

import type { FieldValue, TemplateField } from "@/lib/types";
import { toDisplayString } from "@/lib/values";

interface FieldProps {
  field: TemplateField;
  value: FieldValue;
  required: boolean;
  error?: string;
  onChange: (key: string, value: FieldValue) => void;
  onBlur: (key: string) => void;
}

const inputBase =
  "w-full rounded-md border bg-white px-3 py-2 text-sm shadow-sm outline-none transition-colors " +
  "focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:bg-white/5";

export function Field({ field, value, required, error, onChange, onBlur }: FieldProps) {
  const id = `field-${field.key}`;
  const helpId = field.help ? `${id}-help` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [helpId, errorId].filter(Boolean).join(" ") || undefined;

  const str = toDisplayString(value);
  const borderClass = error
    ? "border-red-500 dark:border-red-400"
    : "border-black/15 dark:border-white/20";
  const inputClass = (extra = "") => `${inputBase} ${borderClass} ${extra}`.trim();

  // Attributes shared by every text-like control.
  const a11y = {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    onBlur: () => onBlur(field.key),
  } as const;

  function control() {
    switch (field.type) {
      case "multiline":
        return (
          <textarea
            {...a11y}
            rows={3}
            className={inputClass("resize-y")}
            value={str}
            placeholder={field.example ? String(field.example) : undefined}
            onChange={(e) => onChange(field.key, e.target.value)}
          />
        );
      case "date":
        return (
          <input
            {...a11y}
            type="date"
            className={inputClass()}
            value={str}
            onChange={(e) => onChange(field.key, e.target.value)}
          />
        );
      case "integer":
        return (
          <input
            {...a11y}
            type="number"
            step={1}
            min={field.validation?.min}
            max={field.validation?.max}
            className={inputClass()}
            value={str}
            onChange={(e) =>
              onChange(field.key, e.target.value === "" ? null : Number(e.target.value))
            }
          />
        );
      case "select":
        return (
          <select
            {...a11y}
            className={inputClass()}
            value={str}
            onChange={(e) => onChange(field.key, e.target.value)}
          >
            <option value="">— Select —</option>
            {field.options?.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );
      case "boolean":
        return (
          <span className="inline-flex items-center gap-2 text-sm">
            <input
              {...a11y}
              type="checkbox"
              className="h-4 w-4"
              checked={Boolean(value)}
              onChange={(e) => onChange(field.key, e.target.checked)}
            />
            <span className="text-black/60 dark:text-white/60">Yes</span>
          </span>
        );
      default:
        // text, party, address
        return (
          <input
            {...a11y}
            type="text"
            className={inputClass()}
            value={str}
            placeholder={field.example ? String(field.example) : undefined}
            onChange={(e) => onChange(field.key, e.target.value)}
          />
        );
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="flex items-center gap-2 text-sm font-medium">
        <span>{field.label}</span>
        {required && <span className="text-red-500">*</span>}
        {field.editability === "free" && (
          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[11px] font-normal text-amber-800 dark:bg-amber-400/15 dark:text-amber-300">
            flagged for review
          </span>
        )}
      </label>
      {control()}
      {field.help && (
        <p id={helpId} className="text-xs text-black/50 dark:text-white/50">
          {field.help}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
