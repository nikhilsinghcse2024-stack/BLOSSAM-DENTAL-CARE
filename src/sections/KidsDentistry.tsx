import { SITE, type ServiceLineId } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { Button } from '../components/Button';
import { ImagePlaceholder } from '../components/ImagePlaceholder';
import { Section } from '../components/Section';

interface KidsDentistryProps {
  onOpenBooking: (preset?: {
    serviceLine?: ServiceLineId;
    treatment?: string;
    note?: string;
  }) => void;
}

export function KidsDentistry({ onOpenBooking }: KidsDentistryProps) {
  return (
    <Section id="kids" tone="petal" number="03" eyebrow="Kids and Family Dentistry">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6 space-y-6">
          <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[#2A1A2D]">
            Gentle first dental visits{' '}
            <span className="italic text-[#8C5A7A]">built on patience.</span>
          </h2>
          <p className="text-[17px] leading-relaxed text-[#2A1A2D]/85">
            Parents who visit with their children specifically note how polite,
            humble, and soft-spoken Dr. Garima is—and how comfortably she puts
            young patients at ease before beginning any check-up.
          </p>

          <div className="space-y-4 border-t border-[#C9A66B]/35 pt-6">
            <div>
              <h3 className="font-display text-2xl text-[#2A1A2D]">
                Calm introductions, never hurried
              </h3>
              <p className="mt-1 text-base text-[#7C6F72]">
                Children are shown instruments gently and spoken to in reassuring
                language so routine visits build lifelong comfort.
              </p>
            </div>
            <div>
              <h3 className="font-display text-2xl text-[#2A1A2D]">
                Clear guidance for parents
              </h3>
              <p className="mt-1 text-base text-[#7C6F72]">
                Every check-up includes practical brushing and preventive guidance
                you can easily follow at home.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <Button
              variant="primary"
              size="lg"
              magnetic
              onClick={() => {
                trackEvent('cta_click', {
                  label: 'book_kids_visit',
                  section: 'kids_dentistry',
                  serviceLine: 'kids',
                });
                onOpenBooking({
                  serviceLine: 'kids',
                  treatment: 'Kids Dentistry',
                });
              }}
            >
              Book a visit for your child
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <ImagePlaceholder
            src={SITE.mediaPlaceholders.kidsCorner.src}
            label={SITE.mediaPlaceholders.kidsCorner.label}
            alt="Warm, calm children's dental consultation space"
            aspectRatio="4/3"
          />
        </div>
      </div>
    </Section>
  );
}
