"use client";

import { ArrowRight, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { isEmail } from "@/lib/validation";

export function NewsletterForm({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const t = useTranslations("newsletter");
  const id = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);
  const light = tone === "light";

  if (done) {
    return (
      <p role="status" className={cn("flex items-start gap-3 text-sm leading-relaxed", light ? "text-ivory/85" : "text-umber")}>
        <Check className="mt-0.5 size-4 shrink-0 text-gold-soft" strokeWidth={1.5} />
        {t("success")}
      </p>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!isEmail(email)) {
          setError(true);
          return;
        }
        setError(false);
        setDone(true);
      }}
    >
      <label htmlFor={`${id}-email`} className="sr-only">
        {t("label")}
      </label>
      <div
        className={cn(
          "flex items-center border-b transition-colors focus-within:border-gold",
          light ? "border-ivory/40" : "border-ink/40",
          error && "border-danger",
        )}
      >
        <input
          id={`${id}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(false);
          }}
          placeholder={t("placeholder")}
          aria-invalid={error || undefined}
          aria-describedby={error ? `${id}-error` : `${id}-consent`}
          className={cn(
            "h-12 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:opacity-60 focus-visible:outline-none sm:text-sm",
            light ? "text-ivory placeholder:text-ivory" : "text-ink placeholder:text-taupe",
          )}
        />
        <button
          type="submit"
          className={cn("group flex h-12 items-center gap-2 pl-4 label", light ? "text-ivory" : "text-ink")}
        >
          {t("submit")}
          <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.25} />
        </button>
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className={cn("mt-3 text-xs", light ? "text-[#e5a99f]" : "text-danger")}>
          {t("invalid")}
        </p>
      ) : (
        <p id={`${id}-consent`} className={cn("mt-3 text-xs leading-relaxed", light ? "text-ivory/55" : "text-taupe")}>
          {t("consent")}
        </p>
      )}
    </form>
  );
}
