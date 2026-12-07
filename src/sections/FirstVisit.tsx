import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Check } from 'lucide-react';
import { SITE } from '../data/site';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { Section } from '../components/Section';

export function FirstVisit() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { allowHeavyMotion } = useMotionConfig();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <Section id="first-visit" tone="petal" number="06" eyebrow="Your First Visit">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Sticky Intro + What to Bring Checklist */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-8">
          <div className="space-y-4">
            <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[#2A1A2D]">
              What your first visit{' '}
              <span className="italic text-[#8C5A7A]">feels like.</span>
            </h2>
            <p className="text-[17px] text-[#7C6F72]">
              From check-in to follow-up, every step is paced calmly so you know
              what comes next.
            </p>
          </div>

          <div className="rounded-[28px] border border-[#C9A66B]/35 bg-[#FBF8F5] p-6 sm:p-7 space-y-4">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8C5A7A]">
              What to bring
            </p>
            <ul className="space-y-3">
              {SITE.firstVisit.whatToBring.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-[#2A1A2D]/90">
                  <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F6E7E4] text-[#8C5A7A]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4-Step Scroll-Linked Story */}
        <div ref={timelineRef} className="lg:col-span-7 relative pl-8 sm:pl-12">
          {/* Background vertical hairline */}
          <div
            aria-hidden="true"
            className="absolute left-3 top-2 bottom-2 w-px bg-[#C9A66B]/35 sm:left-4"
          />
          {/* Scroll-linked Orchid progress line */}
          <motion.div
            aria-hidden="true"
            style={
              allowHeavyMotion
                ? { scaleY, transformOrigin: 'top' }
                : { scaleY: 1 }
            }
            className="absolute left-3 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-[#8C5A7A] sm:left-4"
          />

          <div className="space-y-10 sm:space-y-12">
            {SITE.firstVisit.steps.map((step) => (
              <div
                key={step.number}
                className="relative rounded-[28px] border border-[#C9A66B]/25 bg-[#FBF8F5] p-6 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] top-8 h-3.5 w-3.5 rounded-full border-2 border-[#8C5A7A] bg-[#FBF8F5] sm:-left-[39px]"
                />
                <span className="font-display text-3xl text-[#C9A66B] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-normal text-[#2A1A2D]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[17px] leading-relaxed text-[#7C6F72]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
