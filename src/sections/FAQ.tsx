import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { SITE } from '../data/site';
import { Section } from '../components/Section';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(SITE.faqs[0]?.id ?? null);

  return (
    <Section id="faq" tone="pearl" number="11" eyebrow="Common Questions">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4 space-y-4">
          <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.2rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[#2A1A2D]">
            Helpful answers{' '}
            <span className="italic text-[#8C5A7A]">before you visit.</span>
          </h2>
          <p className="text-[17px] text-[#7C6F72]">
            Items marked placeholder are ready to be confirmed directly with the
            clinic team.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-[#C9A66B]/30 border-y border-[#C9A66B]/30">
          {SITE.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="py-2">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left cursor-pointer"
                >
                  <span className="font-display text-2xl font-normal text-[#2A1A2D]">
                    {faq.question}
                  </span>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C9A66B]/30 text-[#8C5A7A]">
                    {isOpen ? (
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-5 pr-10 text-base leading-relaxed text-[#7C6F72]">
                    <p>{faq.answer}</p>
                    {faq.isPlaceholder && (
                      <p className="mt-1.5 text-xs text-[#8C5A7A]">
                        Placeholder — confirm exact clinic details before launch
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
