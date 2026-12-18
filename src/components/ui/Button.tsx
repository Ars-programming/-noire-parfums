import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "light";

const base =
  "inline-flex items-center justify-center gap-3 px-7 h-12 text-[0.75rem] font-medium uppercase tracking-[0.18em] transition-[background-color,color,border-color,opacity] duration-500 ease-[var(--ease-luxe)] disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-ivory hover:bg-umber",
  secondary: "border border-ink/80 text-ink hover:bg-ink hover:text-ivory",
  ghost: "text-ink hover:text-taupe px-0 h-auto",
  light: "border border-ivory/70 text-ivory hover:bg-ivory hover:text-ink",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}
