"use client";

import { Heart, Menu, Search, ShoppingBag } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { useHydrated } from "@/hooks/useHydrated";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { useCart } from "@/stores/cart";
import { useUI } from "@/stores/ui";
import { useWishlist } from "@/stores/wishlist";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { NAV_LINKS } from "./nav-links";

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const open = useUI((s) => s.open);
  const hydrated = useHydrated();
  const cartCount = useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  const wishCount = useWishlist((s) => s.slugs.length);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cart = hydrated ? cartCount : 0;
  const wish = hydrated ? wishCount : 0;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <aside aria-label={t("announcementLabel")} className="bg-ink text-ivory">
        <p className="container-luxe py-2.5 text-center text-[0.625rem] font-medium tracking-[0.2em] uppercase sm:text-[0.6875rem]">
          {t("announcement")}
        </p>
      </aside>
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-500",
          scrolled
            ? "border-line bg-ivory/90 backdrop-blur-md"
            : "border-transparent bg-ivory",
        )}
      >
        <div className="container-luxe grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:h-20">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => open("menu")}
              className="-ml-2 grid size-11 place-items-center lg:hidden"
              aria-label={t("openMenu")}
              aria-haspopup="dialog"
            >
              <Menu className="size-5" strokeWidth={1.25} />
            </button>
            <nav aria-label={t("mainNav")} className="hidden lg:block">
              <ul className="flex items-center gap-9">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className="link-underline label py-1"
                    >
                      {t(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <Link href="/" aria-label="NOIRÉ PARFUMS" className="justify-self-center">
            <Logo />
          </Link>

          <div className="flex items-center justify-end gap-0.5 sm:gap-1">
            <LocaleSwitcher className="mr-3 hidden lg:flex" />
            <button
              type="button"
              onClick={() => open("search")}
              className="grid size-11 place-items-center transition-colors hover:text-taupe"
              aria-label={t("search")}
              aria-haspopup="dialog"
            >
              <Search className="size-[1.15rem]" strokeWidth={1.25} />
            </button>
            <Link
              href="/wishlist"
              className="relative hidden size-11 place-items-center transition-colors hover:text-taupe sm:grid"
              aria-label={t("wishlistCount", { count: wish })}
            >
              <Heart className="size-[1.15rem]" strokeWidth={1.25} />
              {wish > 0 && <CountBadge value={wish} />}
            </Link>
            <button
              type="button"
              onClick={() => open("cart")}
              className="relative -mr-2 grid size-11 place-items-center transition-colors hover:text-taupe"
              aria-label={t("cartCount", { count: cart })}
              aria-haspopup="dialog"
            >
              <ShoppingBag className="size-[1.15rem]" strokeWidth={1.25} />
              {cart > 0 && <CountBadge value={cart} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

function CountBadge({ value }: { value: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute top-1.5 right-1 grid min-w-4 place-items-center rounded-full bg-ink px-1 text-[0.5625rem] leading-4 font-semibold text-ivory tabular-nums"
    >
      {value > 99 ? "99+" : value}
    </span>
  );
}
