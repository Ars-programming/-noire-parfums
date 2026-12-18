export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-line bg-bone py-5" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap motion-reduce:animate-none">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-12 font-serif text-2xl text-umber italic sm:text-3xl">
            {item}
            <span className="text-sm text-gold not-italic">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
