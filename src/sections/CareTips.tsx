import { SITE } from '../data/site';
import { Section } from '../components/Section';

export function CareTips() {
  return (
    <Section id="care-tips" tone="pearl" number="09" eyebrow="Care Tips">
      <div className="max-w-2xl space-y-4">
        <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[#2A1A2D]">
          Simple daily habits{' '}
          <span className="italic text-[#8C5A7A]">between visits.</span>
        </h2>
        <p className="text-[17px] text-[#7C6F72]">
          Everyday hygiene and sun-care reminders for general awareness. Ask
          your clinician for advice tailored to you.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SITE.careTips.map((tip) => (
          <article
            key={tip.id}
            className="flex flex-col justify-between rounded-[28px] border border-[#C9A66B]/30 bg-[#FBF8F5] p-6 sm:p-7"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C9A66B]">
                {tip.category}
              </p>
              <h3 className="mt-3 font-display text-2xl font-normal text-[#2A1A2D]">
                {tip.title}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[#7C6F72]">
                {tip.detail}
              </p>
            </div>
            {tip.isPlaceholder && (
              <p className="mt-4 text-xs text-[#8C5A7A]">
                Placeholder — confirm clinic post-visit sheet
              </p>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
