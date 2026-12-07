import { SITE, type ServiceLineId } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { Button } from '../components/Button';
import { ImagePlaceholder } from '../components/ImagePlaceholder';
import { Section } from '../components/Section';

interface SkinAestheticsProps {
  onOpenBooking: (preset?: {
    serviceLine?: ServiceLineId;
    treatment?: string;
    note?: string;
  }) => void;
}

export function SkinAesthetics({ onOpenBooking }: SkinAestheticsProps) {
  const skinItems = SITE.treatments.filter((t) => t.pillar === 'skin-hair');

  return (
    <Section id="skin" tone="aubergine" number="04" eyebrow="Skin and Aesthetics">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5 order-2 lg:order-1">
          <ImagePlaceholder
            src={SITE.mediaPlaceholders.skinSuite.src}
            label={SITE.mediaPlaceholders.skinSuite.label}
            alt="Quiet skin and aesthetics consultation room"
            aspectRatio="4/5"
            tone="dark"
          />
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
          <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[#FBF8F5]">
            Attentive skin &amp; hair care,{' '}
            <span className="italic text-[#C9A66B]">guided step by step.</span>
          </h2>
          <p className="text-[17px] leading-relaxed text-[#F6E7E4]/85">
            Patients appreciate our aesthetician’s attentive approach—explaining
            each stage of a facial, pigmentation assessment, or laser hair
            reduction session calmly so you know what is happening throughout.
          </p>

          <div className="divide-y divide-[#C9A66B]/25 border-y border-[#C9A66B]/25">
            {skinItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div>
                  <h3 className="font-display text-2xl text-[#FBF8F5]">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#F6E7E4]/75">{item.shortNote}</p>
                </div>
                <span className="text-xs text-[#C9A66B] whitespace-nowrap shrink-0">
                  Placeholder — confirm with clinic
                </span>
              </div>
            ))}
          </div>

          <p className="text-sm text-[#F6E7E4]/75">
            All skin and laser plans are discussed only after an individual
            assessment of skin type and suitability. Outcomes vary by person.
          </p>

          <div className="pt-1">
            <Button
              variant="light"
              size="lg"
              magnetic
              onClick={() => {
                trackEvent('cta_click', {
                  label: 'book_skin_consultation',
                  section: 'skin_aesthetics',
                  serviceLine: 'skin-hair',
                });
                onOpenBooking({
                  serviceLine: 'skin-hair',
                  treatment: 'Skin Care and Facials',
                });
              }}
            >
              Book a skin consultation
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
