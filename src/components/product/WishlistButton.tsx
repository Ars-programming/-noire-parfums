"use client";

import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";
import { useHydrated } from "@/hooks/useHydrated";
import { cn } from "@/lib/cn";
import { useWishlist } from "@/stores/wishlist";

export function WishlistButton({
  slug,
  name,
  className,
  withLabel = false,
}: {
  slug: string;
  name: string;
  className?: string;
  withLabel?: boolean;
}) {
  const t = useTranslations("product");
  const hydrated = useHydrated();
  const saved = useWishlist((s) => s.slugs.includes(slug));
  const toggle = useWishlist((s) => s.toggle);
  const active = hydrated && saved;
  const label = active ? t("removeFromWishlist") : t("addToWishlist");

  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-pressed={active}
      aria-label={withLabel ? undefined : `${label}: ${name}`}
      className={cn(
        "group inline-flex items-center justify-center gap-2 transition-colors",
        className,
      )}
    >
      <Heart
        className={cn(
          "size-[1.1rem] transition-[fill,transform] duration-500 group-active:scale-90",
          active ? "fill-current" : "fill-transparent",
        )}
        strokeWidth={1.25}
      />
      {withLabel && <span className="label">{label}</span>}
    </button>
  );
}
