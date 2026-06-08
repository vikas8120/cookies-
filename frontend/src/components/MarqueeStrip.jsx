export default function MarqueeStrip() {
  const items = ['Free premium ribbon packaging', 'Same-day demo gifting', 'Cookie tasting kits', 'Freshly baked daily'];

  return (
    <div className="overflow-hidden border-y border-chocolate/10 bg-cream/95">
      <div className="ticker-track flex whitespace-nowrap py-3 text-xs font-semibold uppercase tracking-[0.35em] text-chocolate/70">
        <div className="flex min-w-full gap-10 px-6">
          {[...items, ...items].map((item, index) => (
            <span key={`${item}-${index}`} className="inline-flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-gold" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
