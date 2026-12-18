"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("error");
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container-luxe flex min-h-[60vh] flex-col items-center justify-center py-24 text-center" role="alert">
      <h1 className="text-headline">{t("title")}</h1>
      <p className="mt-5 max-w-md text-taupe">{t("body")}</p>
      <Button className="mt-10" onClick={reset}>
        {t("retry")}
      </Button>
    </section>
  );
}
