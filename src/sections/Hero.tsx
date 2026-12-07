import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Clock, MapPin, MessageCircle, Star } from 'lucide-react';
import { SITE, type ServiceLineId } from '../data/site';
import { getLiveClinicStatus } from '../lib/hours';
import { trackEvent } from '../lib/analytics';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { BlossomToothIllustration } from '../components/BlossomLogoMark';
import { Button } from '../components/Button';
import { ImagePlaceholder } from '../components/ImagePlaceholder';

interface HeroProps {
  onOpenBooking: (preset?: {
    serviceLine?: ServiceLineId;
    treatment?: string;
    note?: string;
  }) => void;
  onScrollTo: (id: string) => void;
}

export function Hero({ onOpenBooking, onScrollTo }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion, allowHeavyMotion } = useMotionConfig();
  const status = getLiveClinicStatus();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 46]);

  const whatsappHref = `https://wa.me/${SITE.clinic.whatsappNumber}?text=${encodeURIComponent(
    'Hello Blossam Dental Care, I would like to book or enquire about a consultation.'
  )}`;

  const lines = [
    'Gentle dental',
    'and skin care,',
  ];

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#FBF8F5] pt-6 pb-14 sm:pt-10 sm:pb-20 lg:min-h-[calc(100svh-104px)] lg:flex lg:flex-col lg:justify-center"
    >
      {/* Subtle botanical warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(246,231,228,0.95)_0%,rgba(251,248,245,0)_72%)]"
      />

      <div className="relative mx-auto w-full max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="space-y-1.5">
              <span className="block text-xs font-medium tracking-[0.16em] text-[#7C6F72] uppercase">
                Dental · Kids · Skin &amp; Hair
              </span>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C9A66B]" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.18em] text-[#C9A66B] uppercase">
                  Sikandra, Agra
                </span>
              </div>
            </div>

            <h1 className="font-display text-[clamp(2.65rem,5.4vw,4.75rem)] leading-[1.03] font-normal tracking-[-0.02em] text-[#2A1A2D]">
              {lines.map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.15 + i * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
              <span className="block overflow-hidden">
                <motion.span
                  className="block italic text-[#8C5A7A]"
                  initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.35,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  explained clearly.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="max-w-xl text-[17px] sm:text-lg leading-relaxed text-[#7C6F72]"
            >
              A calm private clinic on Pashchimpuri Road offering unhurried
              consultations for family dentistry, braces, children’s dental visits
              and thoughtful Skin &amp; Hair Care.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <Button
                variant="primary"
                size="lg"
                magnetic
                onClick={() => {
                  trackEvent('cta_click', {
                    label: 'hero_book_appointment',
                    section: 'hero',
                  });
                  onOpenBooking();
                }}
              >
                Book an Appointment
              </Button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', { section: 'hero' })
                }
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#C9A66B]/50 bg-[#F6E7E4]/75 px-7 py-3 text-base font-medium text-[#2A1A2D] transition-colors hover:bg-[#F6E7E4] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 text-[#8C5A7A]" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </motion.div>

            {/* Quiet self-drawing emblem paired with landmark reassurance */}
            <div className="flex items-center gap-5 pt-3 border-t border-[#C9A66B]/25 max-w-lg">
              <BlossomToothIllustration className="h-20 w-20 shrink-0 sm:h-24 sm:w-24" />
              <div className="space-y-1 text-sm text-[#7C6F72]">
                <p className="font-medium text-[#2A1A2D]">
                  {SITE.clinic.landmark}
                </p>
                <p>Consultation by prior slot or enquiry</p>
                <p>
                  Call{' '}
                  <a
                    href={SITE.clinic.phoneHref}
                    onClick={() =>
                      trackEvent('phone_call_click', { section: 'hero_meta' })
                    }
                    className="font-medium text-[#2A1A2D] underline decoration-[#C9A66B] underline-offset-4 hover:text-[#8C5A7A] tabular-nums"
                  >
                    {SITE.clinic.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Visual Column + Floating Glass Cards */}
          <div className="relative lg:col-span-5">
            <motion.div
              style={allowHeavyMotion ? { y: parallaxY } : undefined}
              className="relative"
            >
              <ImagePlaceholder
                src={SITE.mediaPlaceholders.heroClinic.src}
                label={SITE.mediaPlaceholders.heroClinic.label}
                alt="Blossam Dental Care serene reception area in Sikandra, Agra"
                aspectRatio="4/5"
                className="shadow-[0_24px_60px_rgba(42,26,45,0.08)]"
              />

              {/* Floating Glass Card 1: Live Clinic Status from hours data */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-0">
                <div className="lg:absolute lg:-left-10 lg:top-8 lg:w-[250px] rounded-[24px] border border-[#C9A66B]/35 bg-[#FBF8F5]/88 p-4 backdrop-blur-md shadow-sm">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F6E7E4] text-[#8C5A7A]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#7C6F72]">
                        Clinic Hours
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#2A1A2D]">
                        {status.headline}
                      </p>
                      <p className="mt-0.5 text-xs text-[#7C6F72]">
                        {status.subline}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Glass Card 2: Exact Google Rating & Reviews */}
                <a
                  href="#voices"
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollTo('voices');
                  }}
                  className="lg:absolute lg:-right-5 lg:bottom-8 lg:w-[235px] rounded-[24px] border border-[#C9A66B]/35 bg-[#FBF8F5]/88 p-4 backdrop-blur-md shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-1 text-[#C9A66B]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-[#C9A66B]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-2 font-display text-2xl font-medium text-[#2A1A2D] tabular-nums">
                    {SITE.clinic.googleRating} Google Rating
                  </p>
                  <p className="text-xs text-[#7C6F72] tabular-nums">
                    {SITE.clinic.reviewCount} Reviews on Google
                  </p>
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-10 hidden items-center justify-center lg:flex">
          <button
            type="button"
            onClick={() => onScrollTo('approach')}
            aria-label="Scroll to Our Approach"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] uppercase text-[#7C6F72] hover:text-[#2A1A2D] cursor-pointer"
          >
            <span>Explore the clinic</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#C9A66B]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
