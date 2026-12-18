"use client";

import { Heart, ShoppingBag } from "lucide-react";
import { useTranslations } from "next-intl";
import { Drawer } from "@/components/ui/Drawer";
import { Link, usePathname } from "@/i18n/navigation";
import { useUI } from "@/stores/ui";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { NAV_LINKS } from "./nav-links";

export function MobileMenu() {
  const t = useTranslations("nav");
  const panel = useUI((s) => s.panel);
  const close = useUI((s) => s.close);
  const open = useUI((s) => s.open);
  const pathname = usePathname();

  return (
    <Drawer
      open={panel === "menu"}
      onClose={close}
      side="left"
      title={t("menu")}
      closeLabel={t("closeMenu")}
    >
      <nav aria-label={t("mainNav")} className="flex flex-1 flex-col overflow-y-auto px-6 py-8">
        <ul className="space-y-1">
          <li>
            <Link
              href="/"
              onClick={close}
              aria-current={pathname === "/" ? "page" : undefined}
              className="block py-3 font-serif text-4xl aria-[current=page]:italic"
            >
              NOIRÉ
            </Link>
          </li>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={close}
                aria-current={pathname.startsWith(link.href) ? "page" : undefined}
                className="block py-3 font-serif text-4xl transition-colors hover:text-taupe aria-[current=page]:italic"
              >
                {t(link.key)}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 space-y-1 border-t border-line pt-6">
          <Link href="/wishlist" onClick={close} className="flex items-center gap-3 py-3 label">
            <Heart className="size-4" strokeWidth={1.25} /> {t("wishlist")}
          </Link>
          <button type="button" onClick={() => open("cart")} className="flex items-center gap-3 py-3 label">
            <ShoppingBag className="size-4" strokeWidth={1.25} /> {t("cart")}
          </button>
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-line pt-6">
          <span className="label text-taupe">{t("language")}</span>
          <LocaleSwitcher />
        </div>
      </nav>
    </Drawer>
  );
}
