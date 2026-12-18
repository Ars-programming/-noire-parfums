"use client";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/** Checkout is intentionally not connected: the dialog says so plainly instead of faking an order. */
export function CheckoutButton({ className, disabled }: { className?: string; disabled?: boolean }) {
  const t = useTranslations("cart");
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <Button className={cn("w-full", className)} onClick={() => setOpen(true)} disabled={disabled}>
        {t("checkout")}
      </Button>
      <dialog
        ref={ref}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        className="m-auto w-[min(92vw,30rem)] bg-ivory p-0 text-ink backdrop:bg-ink/50 backdrop:backdrop-blur-[2px]"
      >
        <div className="relative p-8 sm:p-10">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute top-3 right-3 grid size-10 place-items-center hover:text-taupe"
            aria-label={t("checkoutOk")}
          >
            <X className="size-5" strokeWidth={1.25} />
          </button>
          <p className="label text-gold">NOIRÉ</p>
          <h2 id={titleId} className="mt-4 text-3xl">
            {t("checkoutTitle")}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-taupe">{t("checkoutBody")}</p>
          <Button className="mt-8 w-full" onClick={() => setOpen(false)} autoFocus>
            {t("checkoutOk")}
          </Button>
        </div>
      </dialog>
    </>
  );
}
