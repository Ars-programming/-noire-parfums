"use client";

import { AnimatePresence, motion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useMemo, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { getCollection, getProducts } from "@/lib/catalog";
import { applyFilters, countActive, SORTS } from "@/lib/filters";
import { FilterPanel } from "./FilterPanel";
import { useShopFilters } from "./useShopFilters";

export function ShopView() {
  const t = useTranslations();
  const { filters, update, toggle, clear } = useShopFilters();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [q, setQ] = useState(filters.q);
  const searchId = useId();
  const sortId = useId();
  const resultsHeadingId = useId();

  // Keep the input in sync when the URL changes elsewhere (header search, back button).
  const [syncedQ, setSyncedQ] = useState(filters.q);
  if (syncedQ !== filters.q) {
    setSyncedQ(filters.q);
    setQ(filters.q);
  }

  // Debounce typing into the URL.
  useEffect(() => {
    if (q.trim() === filters.q) return;
    const id = window.setTimeout(() => update({ q: q.trim() || null }), 300);
    return () => window.clearTimeout(id);
  }, [q, filters.q, update]);

  const results = useMemo(() => applyFilters(getProducts(), filters), [filters]);
  const active = countActive(filters);

  const chips = [
    ...filters.collections.map((v) => ({ key: "collection" as const, value: v, label: getCollection(v)?.name ?? v })),
    ...filters.families.map((v) => ({ key: "family" as const, value: v, label: t(`families.${v}`) })),
    ...filters.concentrations.map((v) => ({ key: "concentration" as const, value: v, label: t(`concentration.${v}`) })),
  ];

  return (
    <div className="container-luxe pb-24">
      {/* toolbar */}
      <div className="sticky top-16 z-30 -mx-5 border-y border-line bg-ivory/95 px-5 py-3 backdrop-blur sm:-mx-8 sm:px-8 lg:top-20 lg:-mx-12 lg:px-12">
        <div className="flex flex-wrap items-center gap-3 sm:gap-6">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex h-10 items-center gap-2 label lg:hidden"
            aria-haspopup="dialog"
          >
            <SlidersHorizontal className="size-4" strokeWidth={1.25} />
            {active ? t("shop.filterCount", { count: active }) : t("shop.filters")}
          </button>
          <div className="order-last flex w-full items-center gap-2 border-b border-line focus-within:border-ink sm:order-none sm:w-auto sm:min-w-72">
            <Search className="size-4 text-taupe" strokeWidth={1.25} aria-hidden="true" />
            <label htmlFor={searchId} className="sr-only">
              {t("shop.searchLabel")}
            </label>
            <input
              id={searchId}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t("shop.searchPlaceholder")}
              className="h-10 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-taupe focus-visible:outline-none sm:text-sm"
            />
          </div>
          <p className="ml-auto text-xs text-taupe tabular-nums" aria-live="polite">
            {t("shop.results", { count: results.length })}
          </p>
          <div className="flex items-center gap-2">
            <label htmlFor={sortId} className="label sr-only text-taupe sm:not-sr-only">
              {t("shop.sort")}
            </label>
            <select
              id={sortId}
              value={filters.sort}
              onChange={(e) => update({ sort: e.target.value })}
              className="h-10 cursor-pointer bg-transparent pr-1 text-sm outline-none"
            >
              {SORTS.map((s) => (
                <option key={s} value={s}>
                  {t(`shop.sorts.${s}`)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[220px_1fr] xl:grid-cols-[250px_1fr]">
        <aside className="hidden lg:block" aria-label={t("shop.filters")}>
          <div className="sticky top-44">
            <FilterPanel filters={filters} toggle={toggle} update={update} />
            {active > 0 && (
              <button type="button" onClick={clear} className="mt-8 link-underline text-xs text-taupe hover:text-ink">
                {t("shop.clearAll")}
              </button>
            )}
          </div>
        </aside>

        <section aria-labelledby={resultsHeadingId}>
          <h2 id={resultsHeadingId} className="sr-only">
            {t("shop.results", { count: results.length })}
          </h2>
          {(chips.length > 0 || filters.price || filters.q) && (
            <div className="mb-8 flex flex-wrap items-center gap-2">
              {filters.q && <p className="mr-2 font-serif text-2xl">{t("shop.searchFor", { query: filters.q })}</p>}
              {chips.map((c) => (
                <Chip key={`${c.key}-${c.value}`} label={c.label} onRemove={() => toggle(c.key, c.value)} removeLabel={t("shop.removeFilter", { label: c.label })} />
              ))}
              {filters.price && (
                <Chip
                  label={t(`shop.priceBands.${filters.price}`)}
                  onRemove={() => update({ price: null })}
                  removeLabel={t("shop.removeFilter", { label: t(`shop.priceBands.${filters.price}`) })}
                />
              )}
              <button type="button" onClick={clear} className="ml-1 link-underline text-xs text-taupe hover:text-ink">
                {t("shop.clearAll")}
              </button>
            </div>
          )}

          {results.length === 0 ? (
            <div className="flex flex-col items-center border border-line px-6 py-24 text-center">
              <p className="font-serif text-4xl">{t("shop.emptyTitle")}</p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-taupe">{t("shop.emptyBody")}</p>
              <Button className="mt-8" onClick={clear}>
                {t("shop.emptyCta")}
              </Button>
            </div>
          ) : (
            <motion.ul layout className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 xl:grid-cols-3 lg:gap-y-16">
              <AnimatePresence mode="popLayout" initial={false}>
                {results.map((p) => (
                  <motion.li
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ProductCard product={p} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </section>
      </div>

      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} side="left" title={t("shop.filters")} closeLabel={t("common.close")}>
        <div className="flex-1 overflow-y-auto px-6 py-8">
          <FilterPanel filters={filters} toggle={toggle} update={update} />
        </div>
        <div className="grid grid-cols-2 gap-3 border-t border-line p-6">
          <Button variant="secondary" onClick={clear} disabled={active === 0 && !filters.q}>
            {t("shop.clearAll")}
          </Button>
          <Button onClick={() => setMobileOpen(false)}>{t("shop.showResults", { count: results.length })}</Button>
        </div>
      </Drawer>
    </div>
  );
}

function Chip({ label, onRemove, removeLabel }: { label: string; onRemove: () => void; removeLabel: string }) {
  return (
    <button
      type="button"
      onClick={onRemove}
      aria-label={removeLabel}
      className="flex items-center gap-2 border border-line bg-bone px-3 py-1.5 text-xs transition-colors hover:border-ink"
    >
      {label}
      <X className="size-3" strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}
