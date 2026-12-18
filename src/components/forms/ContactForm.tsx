"use client";

import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { isEmail } from "@/lib/validation";

const TOPICS = ["advice", "order", "press", "other"] as const;
type Field = "name" | "email" | "topic" | "message" | "consent";
type Values = { name: string; email: string; topic: string; message: string; consent: boolean };

const initial: Values = { name: "", email: "", topic: "", message: "", consent: false };

function validate(v: Values): Partial<Record<Field, true>> {
  const e: Partial<Record<Field, true>> = {};
  if (v.name.trim().length < 2) e.name = true;
  if (!isEmail(v.email)) e.email = true;
  if (!v.topic) e.topic = true;
  if (v.message.trim().length < 20) e.message = true;
  if (!v.consent) e.consent = true;
  return e;
}

export function ContactForm() {
  const t = useTranslations("contact");
  const id = useId();
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Partial<Record<Field, true>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (submitted) setErrors(validate(next));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus("sending");
    // Frontend-only demo: simulate a short request, nothing is transmitted.
    window.setTimeout(() => {
      setStatus("done");
      requestAnimationFrame(() => successRef.current?.focus());
    }, 700);
  };

  if (status === "done") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="border border-line bg-bone p-10 outline-none">
        <span className="grid size-12 place-items-center rounded-full bg-ink text-ivory">
          <Check className="size-5" strokeWidth={1.5} />
        </span>
        <h2 className="mt-6 text-4xl">{t("successTitle", { name: values.name.trim().split(" ")[0] })}</h2>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-taupe">{t("successBody")}</p>
        <Button
          variant="secondary"
          className="mt-8"
          onClick={() => {
            setValues(initial);
            setErrors({});
            setSubmitted(false);
            setStatus("idle");
          }}
        >
          {t("another")}
        </Button>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;
  const fid = (f: Field) => `${id}-${f}`;
  const describedBy = (f: Field) => (errors[f] ? `${fid(f)}-error` : undefined);

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby={`${id}-title`} className="space-y-7">
      <h2 id={`${id}-title`} className="text-4xl">{t("formTitle")}</h2>

      {submitted && errorCount > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="border-l-2 border-danger bg-danger/5 px-4 py-3 text-sm text-danger outline-none">
          {t("errorSummary", { count: errorCount })}
        </div>
      )}

      <div className="grid gap-7 sm:grid-cols-2">
        <TextField id={fid("name")} label={t("name")} error={errors.name && t("errors.name")} describedBy={describedBy("name")}>
          <input
            id={fid("name")}
            autoComplete="name"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={!!errors.name || undefined}
            aria-describedby={describedBy("name")}
            required
            className={inputClass(!!errors.name)}
          />
        </TextField>
        <TextField id={fid("email")} label={t("email")} error={errors.email && t("errors.email")} describedBy={describedBy("email")}>
          <input
            id={fid("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={!!errors.email || undefined}
            aria-describedby={describedBy("email")}
            required
            className={inputClass(!!errors.email)}
          />
        </TextField>
      </div>

      <TextField id={fid("topic")} label={t("topic")} error={errors.topic && t("errors.topic")} describedBy={describedBy("topic")}>
        <select
          id={fid("topic")}
          value={values.topic}
          onChange={(e) => set("topic", e.target.value)}
          aria-invalid={!!errors.topic || undefined}
          aria-describedby={describedBy("topic")}
          required
          className={cn(inputClass(!!errors.topic), "cursor-pointer", !values.topic && "text-taupe")}
        >
          <option value="" disabled>
            —
          </option>
          {TOPICS.map((topic) => (
            <option key={topic} value={topic} className="text-ink">
              {t(`topics.${topic}`)}
            </option>
          ))}
        </select>
      </TextField>

      <TextField id={fid("message")} label={t("message")} error={errors.message && t("errors.message")} describedBy={describedBy("message")}>
        <textarea
          id={fid("message")}
          rows={5}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={!!errors.message || undefined}
          aria-describedby={describedBy("message")}
          required
          className={cn(inputClass(!!errors.message), "h-auto resize-y py-3")}
        />
      </TextField>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-umber">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(e) => set("consent", e.target.checked)}
            aria-invalid={!!errors.consent || undefined}
            aria-describedby={describedBy("consent")}
            className="mt-1 size-4 shrink-0 accent-ink"
          />
          {t("consent")}
        </label>
        {errors.consent && (
          <p id={`${fid("consent")}-error`} className="mt-2 text-xs text-danger">
            {t("errors.consent")}
          </p>
        )}
      </div>

      <Button type="submit" className="w-full sm:w-auto" disabled={status === "sending"} aria-busy={status === "sending"}>
        {status === "sending" ? t("sending") : t("submit")}
      </Button>
    </form>
  );
}

function inputClass(invalid: boolean) {
  return cn(
    "h-12 w-full border-b bg-transparent text-base outline-none transition-colors focus:border-ink focus-visible:outline-none",
    invalid ? "border-danger" : "border-stone",
  );
}

function TextField({
  id,
  label,
  error,
  describedBy,
  children,
}: {
  id: string;
  label: string;
  error?: string | false;
  describedBy?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="label text-taupe">
        {label}
      </label>
      {children}
      {error && (
        <p id={describedBy} className="mt-2 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
