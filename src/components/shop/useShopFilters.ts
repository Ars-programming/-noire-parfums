"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { parseFilters } from "@/lib/filters";

/** Filter state lives in the URL so results are shareable and survive back/forward navigation. */
export function useShopFilters() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const filters = useMemo(() => parseFilters(new URLSearchParams(params.toString())), [params]);

  const update = useCallback(
    (changes: Record<string, string | string[] | null>) => {
      const next = new URLSearchParams(params.toString());
      for (const [key, value] of Object.entries(changes)) {
        const v = Array.isArray(value) ? value.join(",") : value;
        if (!v || (key === "sort" && v === "featured")) next.delete(key);
        else next.set(key, v);
      }
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [params, pathname, router],
  );

  const toggle = useCallback(
    (key: "collection" | "family" | "concentration", value: string) => {
      const current =
        key === "collection" ? filters.collections : key === "family" ? filters.families : filters.concentrations;
      update({
        [key]: current.includes(value) ? current.filter((v) => v !== value) : [...current, value],
      });
    },
    [filters, update],
  );

  const clear = useCallback(() => {
    update({ collection: null, family: null, concentration: null, price: null, q: null });
  }, [update]);

  return { filters, update, toggle, clear };
}
