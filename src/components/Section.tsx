import type { ReactNode } from 'react';

type SectionTone = 'pearl' | 'petal' | 'aubergine';

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  number?: string;
  eyebrow?: string;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}

const TONE_CLASSES: Record<SectionTone, string> = {
  pearl: 'bg-[#FBF8F5] text-[#2A1A2D]',
  petal: 'bg-[#F6E7E4] text-[#2A1A2D]',
  aubergine: 'bg-[#2A1A2D] text-[#FBF8F5]',
};

export function Section({
  id,
  tone = 'pearl',
  number,
  eyebrow,
  className = '',
  containerClassName = '',
  children,
}: SectionProps) {
  const isDark = tone === 'aubergine';

  return (
    <section
      id={id}
      className={`relative overflow-hidden py-20 md:py-28 ${TONE_CLASSES[tone]} ${className}`}
    >
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(140,90,122,0.28)_0%,rgba(201,166,107,0.08)_45%,transparent_72%)] blur-2xl"
        />
      )}
      <div className={`relative mx-auto max-w-[1220px] px-5 sm:px-8 ${containerClassName}`}>
        {(number || eyebrow) && (
          <div className="mb-6 flex items-center gap-3">
            {number && (
              <span className="font-sans text-xs font-medium tracking-[0.18em] text-[#C9A66B] tabular-nums">
                {number}
              </span>
            )}
            {number && eyebrow && (
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#C9A66B]/60"
              />
            )}
            {eyebrow && (
              <span
                className={`font-sans text-xs font-medium tracking-[0.18em] uppercase ${
                  isDark ? 'text-[#F6E7E4]/85' : 'text-[#7C6F72]'
                }`}
              >
                {eyebrow}
              </span>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
