import { Link } from "@/i18n/navigation";

export function Breadcrumbs({
  items,
  label,
  tone = "dark",
}: {
  items: { href?: string; label: string }[];
  label: string;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <nav aria-label={label} className={light ? "text-xs text-ivory/65" : "text-xs text-taupe"}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className={light ? "link-underline hover:text-ivory" : "link-underline hover:text-ink"}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={light ? "text-ivory" : "text-ink"}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
