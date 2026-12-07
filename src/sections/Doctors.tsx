import { useState } from 'react';
import { SITE, type ServiceLineId } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { Section } from '../components/Section';
import { ImagePlaceholder } from '../components/ImagePlaceholder';
import { Button } from '../components/Button';

interface DoctorsProps {
  onOpenBooking: (preset?: {
    serviceLine?: ServiceLineId;
    treatment?: string;
    note?: string;
  }) => void;
}

export function Doctors({ onOpenBooking }: DoctorsProps) {
  const [revealedId, setRevealedId] = useState<string | null>(null);

  return (
    <Section id="doctors" tone="pearl" number="07" eyebrow="Meet the Doctors">
      <div className="max-w-2xl space-y-4">
        <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[#2A1A2D]">
          Calm clinical guidance,{' '}
          <span className="italic text-[#8C5A7A]">personal attention.</span>
        </h2>
        <p className="text-[17px] text-[#7C6F72]">
          Hover or tap a clinician card to view credential placeholders marked for
          clinic confirmation before launch.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {SITE.doctors.map((doc) => {
          const isOpen = revealedId === doc.id;

          return (
            <article
              key={doc.id}
              onMouseEnter={() => setRevealedId(doc.id)}
              onMouseLeave={() => setRevealedId(null)}
              className="group flex flex-col justify-between rounded-[32px] border border-[#C9A66B]/30 bg-[#FBF8F5] p-6 sm:p-8 transition-shadow hover:shadow-[0_20px_50px_rgba(42,26,45,0.07)]"
            >
              <div>
                <div className="relative">
                  <ImagePlaceholder
                    src={doc.imageSrc}
                    label={doc.imagePlaceholderLabel}
                    alt={doc.name}
                    aspectRatio="4/5"
                  />

                  {/* Subtle glass credential reveal overlay on hover / tap */}
                  <div
                    className={`mt-4 md:mt-0 md:absolute md:inset-x-4 md:bottom-4 rounded-[22px] border border-[#C9A66B]/35 bg-[#FBF8F5]/92 p-4 backdrop-blur-md transition-all duration-300 ${
                      isOpen
                        ? 'md:opacity-100 md:translate-y-0'
                        : 'md:opacity-0 md:translate-y-2 md:pointer-events-none'
                    }`}
                  >
                    <dl className="space-y-1.5 text-xs text-[#2A1A2D]">
                      <div>
                        <dt className="inline font-medium text-[#8C5A7A]">
                          Qualification:{' '}
                        </dt>
                        <dd className="inline text-[#7C6F72]">{doc.qualification}</dd>
                      </div>
                      <div>
                        <dt className="inline font-medium text-[#8C5A7A]">
                          Experience:{' '}
                        </dt>
                        <dd className="inline text-[#7C6F72]">{doc.experience}</dd>
                      </div>
                      <div>
                        <dt className="inline font-medium text-[#8C5A7A]">
                          Registration:{' '}
                        </dt>
                        <dd className="inline text-[#7C6F72]">
                          {doc.registrationNumber}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C9A66B]">
                    {doc.role}
                  </p>
                  <h3 className="font-display text-3xl font-normal text-[#2A1A2D]">
                    {doc.name}
                  </h3>
                  <p className="text-base leading-relaxed text-[#7C6F72]">
                    {doc.bio}
                  </p>
                  <p className="text-xs text-[#7C6F72] pt-1">
                    {doc.focusAreas.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#C9A66B]/25 pt-5">
                <Button
                  variant="primary"
                  size="md"
                  magnetic
                  onClick={() => {
                    trackEvent('cta_click', {
                      label: doc.bookLabel,
                      section: 'doctors',
                      serviceLine: doc.defaultServiceLine,
                    });
                    onOpenBooking({
                      serviceLine: doc.defaultServiceLine,
                      note: `Preferred clinician: ${doc.name}`,
                    });
                  }}
                >
                  {doc.bookLabel}
                </Button>

              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
