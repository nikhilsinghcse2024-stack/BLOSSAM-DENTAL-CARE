import { useState } from 'react';
import { ChevronDown, ChevronUp, ArrowUpRight } from 'lucide-react';
import { SITE, type ServiceLineId, type TreatmentItem } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { Section } from '../components/Section';
import { Button } from '../components/Button';

interface TwoPillarsProps {
  onOpenBooking: (preset?: {
    serviceLine?: ServiceLineId;
    treatment?: string;
    note?: string;
  }) => void;
}

export function TwoPillars({ onOpenBooking }: TwoPillarsProps) {
  const [activePillar, setActivePillar] = useState<'dental' | 'skin-hair'>('dental');
  const [expandedTreatmentId, setExpandedTreatmentId] = useState<string | null>(
    'general-dentistry'
  );

  const pillarTreatments = SITE.treatments.filter(
    (t) => t.pillar === activePillar
  );

  const handleToggleTreatment = (item: TreatmentItem) => {
    const next = expandedTreatmentId === item.id ? null : item.id;
    setExpandedTreatmentId(next);
    if (next) {
      trackEvent('treatment_expand', {
        label: item.name,
        serviceLine: item.serviceLine,
      });
    }
  };

  return (
    <Section id="pillars" tone="pearl" number="02" eyebrow="Two Pillars">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-4">
          <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[#2A1A2D]">
            Two quiet disciplines,{' '}
            <span className="italic text-[#8C5A7A]">one attentive clinic.</span>
          </h2>
          <p className="text-[17px] text-[#7C6F72]">
            Select a care pillar below to explore treatments and what a typical
            consultation involves. All treatment lists and fee ranges below are
            marked to confirm directly with the clinic.
          </p>
        </div>
      </div>

      {/* Large Interactive Two-Panel Pillar Selector */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        <button
          type="button"
          onClick={() => {
            setActivePillar('dental');
            setExpandedTreatmentId('general-dentistry');
          }}
          aria-pressed={activePillar === 'dental'}
          className={`group text-left rounded-[32px] p-7 sm:p-9 transition-all duration-300 cursor-pointer border ${
            activePillar === 'dental'
              ? 'bg-[#2A1A2D] text-[#FBF8F5] border-[#2A1A2D] shadow-[0_20px_50px_rgba(42,26,45,0.12)]'
              : 'bg-[#F6E7E4]/65 text-[#2A1A2D] border-[#C9A66B]/30 hover:bg-[#F6E7E4]'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#C9A66B]">
              Pillar 01 · 6 Services
            </span>
            <ArrowUpRight
              className={`h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                activePillar === 'dental' ? 'text-[#C9A66B]' : 'text-[#8C5A7A]'
              }`}
              aria-hidden="true"
            />
          </div>
          <h3 className="mt-4 font-display text-3xl sm:text-4xl font-normal">
            Dental Care
          </h3>
          <p
            className={`mt-2 text-base leading-relaxed ${
              activePillar === 'dental' ? 'text-[#F6E7E4]/85' : 'text-[#7C6F72]'
            }`}
          >
            General check-ups, scaling and polishing, braces, children’s dental
            visits, root canal consultations, implants &amp; smile planning.
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setActivePillar('skin-hair');
            setExpandedTreatmentId('skin-care-facials');
          }}
          aria-pressed={activePillar === 'skin-hair'}
          className={`group text-left rounded-[32px] p-7 sm:p-9 transition-all duration-300 cursor-pointer border ${
            activePillar === 'skin-hair'
              ? 'bg-[#2A1A2D] text-[#FBF8F5] border-[#2A1A2D] shadow-[0_20px_50px_rgba(42,26,45,0.12)]'
              : 'bg-[#F6E7E4]/65 text-[#2A1A2D] border-[#C9A66B]/30 hover:bg-[#F6E7E4]'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#C9A66B]">
              Pillar 02 · 4 Services
            </span>
            <ArrowUpRight
              className={`h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                activePillar === 'skin-hair' ? 'text-[#C9A66B]' : 'text-[#8C5A7A]'
              }`}
              aria-hidden="true"
            />
          </div>
          <h3 className="mt-4 font-display text-3xl sm:text-4xl font-normal">
            Skin and Hair
          </h3>
          <p
            className={`mt-2 text-base leading-relaxed ${
              activePillar === 'skin-hair'
                ? 'text-[#F6E7E4]/85'
                : 'text-[#7C6F72]'
            }`}
          >
            Attentive facials, pigmentation evaluation, laser hair reduction
            consultations, and scalp &amp; hair care with our skin specialist.
          </p>
        </button>
      </div>

      {/* Asymmetric Bento Grid of Treatments */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
        {pillarTreatments.map((item, idx) => {
          const isExpanded = expandedTreatmentId === item.id;
          const isWide = idx === 0 || idx === 3;

          return (
            <div
              key={item.id}
              className={`${
                isWide ? 'md:col-span-7' : 'md:col-span-5'
              } rounded-[28px] border border-[#C9A66B]/30 bg-[#FBF8F5] p-6 sm:p-7 transition-colors ${
                isExpanded ? 'bg-[#F6E7E4]/45 border-[#8C5A7A]/40' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => handleToggleTreatment(item)}
                aria-expanded={isExpanded}
                className="flex w-full items-start justify-between gap-4 text-left cursor-pointer"
              >
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-[#7C6F72]">
                    {item.confirmLabel}
                  </p>
                  <h4 className="font-display text-2xl sm:text-3xl font-normal text-[#2A1A2D]">
                    {item.name}
                  </h4>
                  <p className="text-base text-[#7C6F72]">{item.shortNote}</p>
                </div>
                <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C9A66B]/30 bg-[#FBF8F5] text-[#8C5A7A]">
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
              </button>

              {isExpanded && (
                <div className="mt-5 space-y-4 border-t border-[#C9A66B]/25 pt-5">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C5A7A]">
                      What to expect
                    </p>
                    <p className="mt-1.5 text-[16px] leading-relaxed text-[#2A1A2D]/90">
                      {item.whatToExpect}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#7C6F72]">
                    <span>{item.durationNote}</span>
                    <span>·</span>
                    <span>{item.feeNote}</span>
                  </div>

                  <div className="pt-1">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        trackEvent('cta_click', {
                          label: 'book_treatment',
                          treatment: item.name,
                          serviceLine: item.serviceLine,
                        });
                        onOpenBooking({
                          serviceLine: item.serviceLine,
                          treatment: item.name,
                        });
                      }}
                    >
                      Book a consultation for this
                    </Button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
