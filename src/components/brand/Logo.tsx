import { cn } from "@/lib/cn";

/** Original NOIRÉ wordmark: spaced serif capitals with a hairline and the house descriptor. */
export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex flex-col items-center leading-none", className)}>
      <span className="font-serif text-[1.65rem] tracking-[0.32em] pl-[0.32em] sm:text-[1.9rem]">
        NOIRÉ
      </span>
      {!compact && (
        <span className="mt-1 flex items-center gap-2 text-[0.5rem] font-medium tracking-[0.5em] pl-[0.5em] uppercase opacity-70">
          Parfums
        </span>
      )}
    </span>
  );
}
