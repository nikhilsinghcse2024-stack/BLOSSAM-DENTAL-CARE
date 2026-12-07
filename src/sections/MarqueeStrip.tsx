import { SITE } from '../data/site';

export function MarqueeStrip() {
  const items = [...SITE.marqueeItems, ...SITE.marqueeItems];

  return (
    <div
      aria-label="Clinic services overview"
      className="relative overflow-hidden border-y border-[#C9A66B]/25 bg-[#F6E7E4]/55 py-4"
    >
      <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
        {items.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-display text-xl sm:text-2xl italic text-[#2A1A2D]">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#C9A66B]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
