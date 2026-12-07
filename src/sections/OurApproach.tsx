import { motion } from 'motion/react';
import { SITE } from '../data/site';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { ImagePlaceholder } from '../components/ImagePlaceholder';
import { Section } from '../components/Section';

export function OurApproach() {
  const { prefersReducedMotion } = useMotionConfig();

  return (
    <Section id="approach" tone="pearl" number="01" eyebrow="Our Approach">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[#2A1A2D]">
            Care shaped around{' '}
            <span className="italic text-[#8C5A7A]">calm clarity,</span> not rush.
          </h2>
          <p className="text-[17px] leading-relaxed text-[#7C6F72]">
            Every detail patients mention about Blossam Dental Care comes back to
            how they are treated: an unhurried conversation, a peaceful room, and
            thoughtful explanations at every step.
          </p>
          <ImagePlaceholder
            src={SITE.mediaPlaceholders.approachClinic.src}
            label={SITE.mediaPlaceholders.approachClinic.label}
            alt="Quiet consultation room at Blossam Dental Care"
            aspectRatio="3/4"
            className="max-w-md"
          />
        </div>

        <div className="lg:col-span-7 divide-y divide-[#C9A66B]/30 border-y border-[#C9A66B]/30">
          {SITE.approachPrinciples.map((item, idx) => (
            <motion.article
              key={item.numeral}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-10"
            >
              <div className="sm:col-span-3">
                <span className="font-display text-5xl sm:text-6xl font-normal text-[#C9A66B] tabular-nums">
                  {item.numeral}
                </span>
              </div>
              <div className="sm:col-span-9 space-y-2.5">
                <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#2A1A2D]">
                  {item.title}
                </h3>
                <p className="text-[17px] leading-relaxed text-[#7C6F72]">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  );
}
