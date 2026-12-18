"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { BottleArt } from "@/components/product/BottleArt";
import { buttonClass } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import type { Product } from "@/types/product";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({ product, companions }: { product: Product; companions: Product[] }) {
  const t = useTranslations("home");
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="grain relative overflow-hidden bg-ink text-ivory" aria-labelledby="hero-title">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 70% at 72% 45%, rgba(169,132,79,0.28), transparent 70%), radial-gradient(50% 60% at 20% 100%, rgba(91,42,42,0.35), transparent 70%), linear-gradient(180deg, #14110e, #0e0d0b)",
        }}
      />
      <div className="relative z-[2] container-luxe grid min-h-[calc(100svh-6.5rem)] items-center gap-4 py-12 lg:grid-cols-[1.05fr_1fr] lg:py-0">
        <motion.div style={{ opacity: fade }} className="max-w-2xl">
          <motion.p
            className="label text-gold-soft"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.1 }}
          >
            {t("heroEyebrow")}
          </motion.p>
          <motion.h1
            id="hero-title"
            className="mt-7 text-display"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease, delay: 0.2 }}
          >
            {t("heroTitle")}
          </motion.h1>
          <motion.p
            className="mt-8 max-w-md text-[0.9375rem] leading-relaxed text-ivory/70"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease, delay: 0.45 }}
          >
            {t("heroBody")}
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease, delay: 0.6 }}
          >
            <Link href="/shop" className={buttonClass("primary", "bg-ivory text-ink hover:bg-gold-soft")}>
              {t("heroPrimary")}
            </Link>
            <Link href="/collections" className={buttonClass("light")}>
              {t("heroSecondary")}
            </Link>
          </motion.div>
        </motion.div>

        <motion.div style={{ y }} className="relative mx-auto aspect-[4/5] w-full max-w-[300px] sm:max-w-[460px] lg:max-w-none">
          <motion.div
            className="absolute inset-0 flex items-end justify-center"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, ease, delay: 0.3 }}
          >
            {companions[0] && (
              <BottleArt product={companions[0]} transparent className="absolute bottom-[4%] left-[-6%] h-[70%] w-auto opacity-70 blur-[1px]" />
            )}
            {companions[1] && (
              <BottleArt product={companions[1]} transparent className="absolute right-[-8%] bottom-[2%] h-[64%] w-auto opacity-60 blur-[1.5px]" />
            )}
            <Link href={`/product/${product.slug}`} aria-label={t("heroProduct", { name: product.name })} className="relative block h-full">
              <BottleArt product={product} transparent className="h-full w-auto drop-shadow-[0_40px_60px_rgba(0,0,0,0.5)]" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
      <div className="absolute bottom-6 left-1/2 z-[2] hidden -translate-x-1/2 flex-col items-center gap-3 text-ivory/50 lg:flex" aria-hidden="true">
        <span className="label text-[0.5625rem]">{t("scroll")}</span>
        <span className="h-10 w-px origin-top animate-pulse bg-ivory/40" />
      </div>
    </section>
  );
}
