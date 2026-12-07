import { SITE } from '../data/site';

export function TrustBand() {
  return (
    <section
      aria-label="Clinic summary facts"
      className="bg-[#2A1A2D] py-12 text-[#FBF8F5] border-y border-[#C9A66B]/25"
    >
      <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-8 px-5 sm:grid-cols-3 sm:px-8">
        {SITE.trustStats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-start sm:items-center sm:text-center border-l border-[#C9A66B]/30 pl-5 sm:border-l-0 sm:pl-0"
          >
            <span className="font-display text-3xl sm:text-4xl font-normal text-[#FBF8F5] tabular-nums">
              {stat.value}
            </span>
            <span className="mt-1 text-sm tracking-[0.06em] text-[#C9A66B]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
