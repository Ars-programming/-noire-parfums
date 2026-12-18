import { cn } from "@/lib/cn";

export function PageHeader({
  eyebrow,
  title,
  intro,
  className,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className={cn("container-luxe pt-14 pb-10 sm:pt-20 lg:pt-24", className)}>
      {eyebrow && <p className="label text-gold">{eyebrow}</p>}
      <h1 className="mt-5 max-w-4xl text-headline">{title}</h1>
      {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-taupe">{intro}</p>}
      {children}
    </header>
  );
}
