"use client";

import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { getCollections, getProducts } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { CONCENTRATIONS, FAMILIES, PRICE_BANDS, type ShopFilters } from "@/lib/filters";

interface Props {
  filters: ShopFilters;
  toggle: (key: "collection" | "family" | "concentration", value: string) => void;
  update: (changes: Record<string, string | null>) => void;
}

export function FilterPanel({ filters, toggle, update }: Props) {
  const t = useTranslations();
  const products = getProducts();
  const count = (pred: (p: (typeof products)[number]) => boolean) => products.filter(pred).length;

  return (
    <div className="space-y-9">
      <FilterGroup legend={t("shop.collection")}>
        {getCollections().map((c) => (
          <CheckOption
            key={c.slug}
            label={c.name}
            count={count((p) => p.collection === c.slug)}
            checked={filters.collections.includes(c.slug)}
            onChange={() => toggle("collection", c.slug)}
          />
        ))}
      </FilterGroup>
      <FilterGroup legend={t("shop.family")}>
        {FAMILIES.map((f) => (
          <CheckOption
            key={f}
            label={t(`families.${f}`)}
            count={count((p) => p.family === f)}
            checked={filters.families.includes(f)}
            onChange={() => toggle("family", f)}
          />
        ))}
      </FilterGroup>
      <FilterGroup legend={t("shop.concentration")}>
        {CONCENTRATIONS.map((c) => (
          <CheckOption
            key={c}
            label={t(`concentration.${c}`)}
            count={count((p) => p.concentration === c)}
            checked={filters.concentrations.includes(c)}
            onChange={() => toggle("concentration", c)}
          />
        ))}
      </FilterGroup>
      <FilterGroup legend={t("shop.price")}>
        {PRICE_BANDS.map((band) => (
          <CheckOption
            key={band}
            type="radio"
            name="price"
            label={t(`shop.priceBands.${band}`)}
            checked={filters.price === band}
            onChange={() => update({ price: filters.price === band ? null : band })}
          />
        ))}
      </FilterGroup>
    </div>
  );
}

function FilterGroup({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="label mb-4 text-ink">{legend}</legend>
      <div className="space-y-1">{children}</div>
    </fieldset>
  );
}

function CheckOption({
  label,
  count,
  checked,
  onChange,
  type = "checkbox",
  name,
}: {
  label: string;
  count?: number;
  checked: boolean;
  onChange: () => void;
  type?: "checkbox" | "radio";
  name?: string;
}) {
  return (
    <label className="group flex cursor-pointer items-center gap-3 py-1.5 text-sm">
      <input
        type={type === "radio" ? "checkbox" : "checkbox"}
        name={name}
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={cn(
          "grid size-4 shrink-0 place-items-center border transition-colors peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold",
          type === "radio" && "rounded-full",
          checked ? "border-ink bg-ink text-ivory" : "border-stone group-hover:border-ink",
        )}
      >
        {checked && <Check className="size-3" strokeWidth={2} />}
      </span>
      <span className={cn("flex-1", checked ? "text-ink" : "text-umber")}>{label}</span>
      {count !== undefined && <span className="text-xs text-taupe tabular-nums">{count}</span>}
    </label>
  );
}
