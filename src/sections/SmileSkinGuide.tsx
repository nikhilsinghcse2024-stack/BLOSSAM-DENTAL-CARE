import { useState } from 'react';
import { Lock, Phone, AlertCircle, ArrowRight } from 'lucide-react';
import { SITE, type ServiceLineId } from '../data/site';
import {
  GUIDE_REGIONS,
  getGuidePreview,
  type DurationChoice,
  type GuidePreview,
  type GuideRegionId,
  type VisitTimePreference,
} from '../lib/guide';
import { trackEvent } from '../lib/analytics';
import { Section } from '../components/Section';
import { Button } from '../components/Button';

interface SmileSkinGuideProps {
  onOpenBooking: (preset?: {
    serviceLine?: ServiceLineId;
    treatment?: string;
    note?: string;
  }) => void;
}

const DURATION_OPTIONS: { id: DurationChoice; label: string }[] = [
  { id: 'just-started', label: 'Just started (days)' },
  { id: 'few-weeks', label: 'A few weeks' },
  { id: 'ongoing-checkup', label: 'Routine check-up' },
];

const VISIT_TIME_OPTIONS: { id: VisitTimePreference; label: string }[] = [
  { id: 'morning', label: 'Morning' },
  { id: 'afternoon', label: 'Afternoon' },
  { id: 'evening', label: 'Evening' },
  { id: 'flexible', label: 'Flexible' },
];

export function SmileSkinGuide({ onOpenBooking }: SmileSkinGuideProps) {
  const [region, setRegion] = useState<GuideRegionId | null>('teeth');
  const [duration, setDuration] = useState<DurationChoice | null>('just-started');
  const [visitTime, setVisitTime] = useState<VisitTimePreference | null>('morning');
  const [validationMsg, setValidationMsg] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<GuidePreview | null>(null);

  const handleGenerate = async () => {
    if (!region || !duration || !visitTime) {
      setValidationMsg(
        'Please select a focus area and answer both short questions to see your visit preview.'
      );
      return;
    }

    setValidationMsg('');
    setLoading(true);
    trackEvent('guide_preview', { region, duration, visitTime });

    try {
      const [result] = await Promise.all([
        getGuidePreview({ region, duration, visitTime }),
        new Promise((resolve) => window.setTimeout(resolve, 1150)),
      ]);
      setPreview(result);
    } catch {
      // Never surface technical errors to the visitor
    } finally {
      setLoading(false);
    }
  };

  const activeRegionObj = GUIDE_REGIONS.find((r) => r.id === region);

  return (
    <Section id="guide" tone="pearl" number="05" eyebrow="Smile and Skin Guide">
      <div className="max-w-2xl space-y-4">
        <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[#2A1A2D]">
          Not sure what your{' '}
          <span className="italic text-[#8C5A7A]">first visit involves?</span>
        </h2>
        <p className="text-[17px] text-[#7C6F72]">
          Tap an area on the face and smile illustration, answer two quick
          questions, and preview what a typical consultation covers.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Interactive SVG Tooth & Face Diagram + Region Buttons */}
        <div className="lg:col-span-5 rounded-[32px] border border-[#C9A66B]/30 bg-[#F6E7E4]/55 p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#7C6F72]">
              Interactive Diagram
            </span>
            <span className="text-xs font-medium text-[#8C5A7A]">
              {activeRegionObj ? activeRegionObj.label : 'Choose a region'}
            </span>
          </div>

          {/* Bespoke SVG Face & Tooth Diagram with clickable hotspots */}
          <div className="my-5 flex justify-center">
            <svg
              viewBox="0 0 320 340"
              className="w-full max-w-[290px]"
              role="group"
              aria-label="Interactive face, hair, and dental region selector"
            >
              {/* Soft botanical background aura */}
              <circle
                cx="160"
                cy="165"
                r="138"
                fill="#FBF8F5"
                stroke="#C9A66B"
                strokeOpacity="0.35"
                strokeWidth="1"
              />

              {/* Hair silhouette hotspot */}
              <g
                onClick={() => setRegion('hair')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label="Select Hair and Scalp region"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setRegion('hair');
                  }
                }}
              >
                <path
                  d="M78 135 C76 74, 112 42, 160 42 C208 42, 244 74, 242 135 C234 95, 204 78, 160 78 C116 78, 86 95, 78 135 Z"
                  fill={region === 'hair' ? '#8C5A7A' : '#E7D4D0'}
                  fillOpacity={region === 'hair' ? 0.35 : 0.7}
                  stroke={region === 'hair' ? '#8C5A7A' : '#7C6F72'}
                  strokeWidth={region === 'hair' ? 2 : 1.2}
                />
                <circle
                  cx="160"
                  cy="58"
                  r="6"
                  fill={region === 'hair' ? '#8C5A7A' : '#C9A66B'}
                />
              </g>

              {/* Face / Skin contour hotspot */}
              <g
                onClick={() => setRegion('skin')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label="Select Skin Care region"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setRegion('skin');
                  }
                }}
              >
                <path
                  d="M95 122 C95 88, 225 88, 225 122 C225 178, 200 225, 160 232 C120 225, 95 178, 95 122 Z"
                  fill={region === 'skin' ? '#F6E7E4' : '#FBF8F5'}
                  stroke={region === 'skin' ? '#8C5A7A' : '#2A1A2D'}
                  strokeOpacity={region === 'skin' ? 1 : 0.55}
                  strokeWidth={region === 'skin' ? 2.2 : 1.4}
                />
                {/* Calm closed eyes & nose line */}
                <path
                  d="M122 136 Q132 142 142 136 M178 136 Q188 142 198 136 M160 138 L157 162 Q160 166 165 163"
                  fill="none"
                  stroke="#7C6F72"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                {/* Cheek skin dot */}
                <circle
                  cx="204"
                  cy="162"
                  r="6"
                  fill={region === 'skin' ? '#8C5A7A' : '#C9A66B'}
                />
              </g>

              {/* Smile / Dental inset card inside SVG */}
              <rect
                x="62"
                y="236"
                width="196"
                height="86"
                rx="22"
                fill="#FBF8F5"
                stroke="#C9A66B"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />

              {/* Gums arch hotspot */}
              <g
                onClick={() => setRegion('gums')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label="Select Gums region"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setRegion('gums');
                  }
                }}
              >
                <path
                  d="M84 268 Q160 245 236 268 Q232 280 160 264 Q88 280 84 268 Z"
                  fill={region === 'gums' ? '#8C5A7A' : '#E5B8B4'}
                  fillOpacity={region === 'gums' ? 0.55 : 0.75}
                  stroke={region === 'gums' ? '#8C5A7A' : '#8C5A7A'}
                  strokeWidth={region === 'gums' ? 2 : 1}
                />
              </g>

              {/* Teeth hotspot */}
              <g
                onClick={() => setRegion('teeth')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label="Select Teeth region"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setRegion('teeth');
                  }
                }}
              >
                {[102, 124, 146, 168, 190].map((x, idx) => (
                  <rect
                    key={x}
                    x={x}
                    y={271}
                    width="18"
                    height={idx === 1 || idx === 2 || idx === 3 ? 25 : 22}
                    rx="5"
                    fill={region === 'teeth' ? '#F6E7E4' : '#FFFFFF'}
                    stroke={region === 'teeth' ? '#8C5A7A' : '#2A1A2D'}
                    strokeOpacity={region === 'teeth' ? 1 : 0.65}
                    strokeWidth={region === 'teeth' ? 2 : 1.2}
                  />
                ))}
              </g>

              {/* Braces wire overlay hotspot */}
              <g
                onClick={() => setRegion('braces')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label="Select Braces and Alignment region"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setRegion('braces');
                  }
                }}
              >
                <line
                  x1="100"
                  y1="283"
                  x2="212"
                  y2="283"
                  stroke={region === 'braces' ? '#8C5A7A' : '#C9A66B'}
                  strokeWidth={region === 'braces' ? 2.4 : 1.4}
                />
                {[111, 133, 155, 177, 199].map((cx) => (
                  <rect
                    key={cx}
                    x={cx - 3.5}
                    y="279.5"
                    width="7"
                    height="7"
                    rx="1.5"
                    fill={region === 'braces' ? '#8C5A7A' : '#C9A66B'}
                  />
                ))}
              </g>

              {/* Kids small tooth icon hotspot */}
              <g
                onClick={() => setRegion('kids')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label="Select Kids Dentistry region"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setRegion('kids');
                  }
                }}
              >
                <circle
                  cx="264"
                  cy="279"
                  r="20"
                  fill={region === 'kids' ? '#8C5A7A' : '#FBF8F5'}
                  stroke={region === 'kids' ? '#8C5A7A' : '#C9A66B'}
                  strokeWidth="1.6"
                />
                <text
                  x="264"
                  y="283"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="600"
                  fill={region === 'kids' ? '#FBF8F5' : '#2A1A2D'}
                >
                  Kids
                </text>
              </g>
            </svg>
          </div>

          {/* Accessible 6-Region Selector Grid */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {GUIDE_REGIONS.map((item) => {
              const selected = region === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setRegion(item.id);
                    setValidationMsg('');
                  }}
                  aria-pressed={selected}
                  className={`min-h-[44px] rounded-2xl border px-3 py-2 text-left text-sm font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#8C5A7A] bg-[#8C5A7A] text-[#FBF8F5]'
                      : 'border-[#C9A66B]/30 bg-[#FBF8F5] text-[#2A1A2D] hover:bg-[#F6E7E4]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: 2 Short Questions + Preview Card */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-[32px] border border-[#C9A66B]/30 bg-[#FBF8F5] p-6 sm:p-8 space-y-6">
            {/* Question 1 */}
            <fieldset className="space-y-3">
              <legend className="text-sm font-medium text-[#2A1A2D]">
                1. How long has this been on your mind?
              </legend>
              <div className="flex flex-wrap gap-2.5">
                {DURATION_OPTIONS.map((opt) => {
                  const selected = duration === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setDuration(opt.id);
                        setValidationMsg('');
                      }}
                      aria-pressed={selected}
                      className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        selected
                          ? 'border-[#2A1A2D] bg-[#2A1A2D] text-[#FBF8F5]'
                          : 'border-[#C9A66B]/35 bg-[#FBF8F5] text-[#2A1A2D] hover:bg-[#F6E7E4]/70'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Question 2 */}
            <fieldset className="space-y-3">
              <legend className="text-sm font-medium text-[#2A1A2D]">
                2. Preferred visit time?
              </legend>
              <div className="flex flex-wrap gap-2.5">
                {VISIT_TIME_OPTIONS.map((opt) => {
                  const selected = visitTime === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setVisitTime(opt.id);
                        setValidationMsg('');
                      }}
                      aria-pressed={selected}
                      className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        selected
                          ? 'border-[#2A1A2D] bg-[#2A1A2D] text-[#FBF8F5]'
                          : 'border-[#C9A66B]/35 bg-[#FBF8F5] text-[#2A1A2D] hover:bg-[#F6E7E4]/70'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {validationMsg && (
              <p role="alert" className="text-sm font-medium text-[#754764]">
                {validationMsg}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#C9A66B]/25 pt-5">
              <Button
                variant="primary"
                size="md"
                onClick={handleGenerate}
                disabled={loading}
              >
                {loading ? 'Preparing your visit preview...' : 'Show Visit Preview'}
              </Button>
              <span className="text-xs text-[#7C6F72]">
                {SITE.compliance.guideDisclaimer}
              </span>
            </div>
          </div>

          {/* ~1.2s Skeleton Loading State */}
          {loading && (
            <div
              aria-busy="true"
              aria-label="Preparing consultation preview"
              className="rounded-[32px] border border-[#C9A66B]/30 bg-[#F6E7E4]/45 p-6 sm:p-8 space-y-4 animate-pulse"
            >
              <div className="h-4 w-40 rounded bg-[#C9A66B]/30" />
              <div className="h-7 w-72 rounded bg-[#8C5A7A]/20" />
              <div className="h-16 w-full rounded-2xl bg-[#FBF8F5]" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="h-24 rounded-2xl bg-[#FBF8F5]" />
                <div className="h-24 rounded-2xl bg-[#FBF8F5]" />
              </div>
            </div>
          )}

          {/* Preview Result Card */}
          {!loading && preview && (
            <div className="rounded-[32px] border border-[#C9A66B]/40 bg-[#F6E7E4]/55 p-6 sm:p-8 space-y-5">
              {preview.urgentWarning && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#8C5A7A]/35 bg-[#FBF8F5] px-4 py-3 text-sm text-[#2A1A2D]">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8C5A7A]"
                      aria-hidden="true"
                    />
                    <span>{preview.urgentWarning}</span>
                  </div>
                  <a
                    href={SITE.clinic.phoneHref}
                    onClick={() =>
                      trackEvent('phone_call_click', { section: 'guide_urgent' })
                    }
                    className="inline-flex items-center gap-1.5 font-medium text-[#8C5A7A] underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{SITE.clinic.phoneDisplay}</span>
                  </a>
                </div>
              )}

              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C5A7A]">
                  Consultation Preview · {preview.regionLabel}
                </p>
                <h3 className="font-display text-3xl text-[#2A1A2D]">
                  {preview.consultationType}
                </h3>
                <p className="text-base leading-relaxed text-[#2A1A2D]/85">
                  <strong className="font-medium text-[#2A1A2D]">
                    What the doctor may check:
                  </strong>{' '}
                  {preview.whatDoctorMayExamine}
                </p>
              </div>

              {/* One visible helpful tip */}
              <div className="rounded-2xl border border-[#C9A66B]/30 bg-[#FBF8F5] p-4">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#C9A66B]">
                  Helpful Note Before You Arrive
                </p>
                <p className="mt-1.5 text-base text-[#2A1A2D]">{preview.visibleTip}</p>
              </div>

              {/* Blurred & Locked Preview Sections */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="relative overflow-hidden rounded-2xl border border-[#C9A66B]/30 bg-[#FBF8F5]/80 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium tracking-[0.12em] uppercase text-[#7C6F72]">
                      What to prepare
                    </span>
                    <Lock className="h-4 w-4 text-[#8C5A7A]" aria-hidden="true" />
                  </div>
                  <ul
                    aria-hidden="true"
                    className="mt-2.5 space-y-1.5 text-sm text-[#7C6F72] blur-[5px] select-none"
                  >
                    {preview.lockedWhatToPrepare.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs font-medium text-[#8C5A7A]">
                    Shared during consultation booking
                  </p>
                </div>

                <div className="relative overflow-hidden rounded-2xl border border-[#C9A66B]/30 bg-[#FBF8F5]/80 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium tracking-[0.12em] uppercase text-[#7C6F72]">
                      Care until your visit
                    </span>
                    <Lock className="h-4 w-4 text-[#8C5A7A]" aria-hidden="true" />
                  </div>
                  <ul
                    aria-hidden="true"
                    className="mt-2.5 space-y-1.5 text-sm text-[#7C6F72] blur-[5px] select-none"
                  >
                    {preview.lockedCareUntilVisit.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs font-medium text-[#8C5A7A]">
                    Tailored by your clinician
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <Button
                  variant="primary"
                  size="md"
                  magnetic
                  onClick={() => {
                    trackEvent('cta_click', {
                      label: 'guide_book_consultation',
                      region: preview.regionLabel,
                    });
                    onOpenBooking({
                      serviceLine: preview.serviceLine,
                      treatment: preview.consultationType,
                      note: `Request: Consultation guidance (${preview.regionLabel}, ${duration ?? ''}, preferred ${visitTime ?? ''})`,
                    });
                  }}
                >
                  <span>Get your personalised guidance at a consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <span className="text-xs text-[#7C6F72]">
                  {SITE.compliance.guideDisclaimer}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
