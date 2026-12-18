"use client";

import { ArrowRight, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useDeferredValue, useId, useState } from "react";
import { ProductImage } from "@/components/product/ProductImage";
import { Drawer } from "@/components/ui/Drawer";
import { Link, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { fromPrice, getProducts } from "@/lib/catalog";
import { searchProducts } from "@/lib/filters";
import { formatPrice } from "@/lib/format";
import { useUI } from "@/stores/ui";

export function SearchOverlay() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const router = useRouter();
  const panel = useUI((s) => s.panel);
  const close = useUI((s) => s.close);
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const inputId = useId();
  const resultsId = useId();
  const terms = t.raw("search.terms") as string[];

  const trimmed = deferred.trim();
  const results = trimmed
    ? searchProducts(getProducts(), trimmed).slice(0, 6)
    : [];

  const submit = (q: string) => {
    close();
    router.push(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : "/shop");
  };

  return (
    <Drawer
      open={panel === "search"}
      onClose={close}
      side="top"
      title={t("search.title")}
      closeLabel={t("common.close")}
    >
      <div className="container-luxe overflow-y-auto pt-8 pb-12">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            submit(query);
          }}
          className="border-ink flex items-center gap-4 border-b pb-3"
        >
          <Search
            className="size-5 shrink-0"
            strokeWidth={1.25}
            aria-hidden="true"
          />
          <label htmlFor={inputId} className="sr-only">
            {t("search.label")}
          </label>
          <input
            id={inputId}
            data-autofocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("search.placeholder")}
            autoComplete="off"
            aria-controls={resultsId}
            className="placeholder:text-taupe h-12 min-w-0 flex-1 bg-transparent font-serif text-2xl outline-none focus-visible:outline-none sm:text-4xl"
          />
        </form>

        <div id={resultsId} aria-live="polite" className="mt-8">
          {!trimmed ? (
            <div>
              <p className="label text-taupe">{t("search.suggestions")}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {terms.map((term) => (
                  <li key={term}>
                    <button
                      type="button"
                      onClick={() => setQuery(term)}
                      className="border-line hover:border-ink border px-4 py-2 text-sm transition-colors"
                    >
                      {term}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : results.length === 0 ? (
            <p className="text-taupe">
              {t("search.noResults", { query: trimmed })}
            </p>
          ) : (
            <div>
              <div className="flex items-baseline justify-between">
                <p className="label text-taupe">
                  {t("search.results", {
                    count: searchProducts(getProducts(), trimmed).length,
                  })}
                </p>
                <button
                  type="button"
                  onClick={() => submit(trimmed)}
                  className="group label flex items-center gap-2"
                >
                  {t("search.viewAll")}
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    strokeWidth={1.25}
                  />
                </button>
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {results.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/product/${p.slug}`}
                      onClick={close}
                      className="group block"
                    >
                      <div className="bg-sand overflow-hidden">
                        <span className="relative block aspect-[4/5] w-full transition-transform duration-700 group-hover:scale-105">
                          <ProductImage
                            product={p}
                            sizes="(min-width: 1024px) 15vw, 30vw"
                          />
                        </span>
                      </div>
                      <p className="mt-3 font-serif text-lg leading-tight">
                        {p.name}
                      </p>
                      <p className="text-taupe text-xs">
                        {t("common.from", {
                          price: formatPrice(fromPrice(p), locale),
                        })}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </Drawer>
  );
}
