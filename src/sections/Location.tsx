import { MapPin, Phone, Navigation, Clock } from 'lucide-react';
import { SITE } from '../data/site';
import { getLiveClinicStatus } from '../lib/hours';
import { trackEvent } from '../lib/analytics';
import { Section } from '../components/Section';

export function Location() {
  const status = getLiveClinicStatus();

  return (
    <Section id="location" tone="petal" number="12" eyebrow="Visit the Clinic">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Stylised Embedded Google Map */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-[32px] border border-[#C9A66B]/35 bg-[#FBF8F5] p-3 sm:p-4">
          <div className="relative overflow-hidden rounded-[24px] bg-[#F6E7E4] aspect-[16/11] lg:aspect-auto lg:min-h-[420px]">
            <iframe
              title="Map showing Blossam Dental Care on Pashchimpuri Road, Sikandra, Agra"
              src={SITE.clinic.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 filter contrast-[0.95] saturate-[0.85]"
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 py-2">
            <div className="flex items-center gap-2 text-sm text-[#2A1A2D]">
              <MapPin className="h-4 w-4 shrink-0 text-[#8C5A7A]" aria-hidden="true" />
              <span>{SITE.clinic.landmark}</span>
            </div>
            <a
              href={SITE.clinic.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('cta_click', {
                  label: 'get_directions',
                  section: 'location',
                })
              }
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#8C5A7A] px-5 py-2 text-sm font-medium text-[#FBF8F5] hover:bg-[#754764] whitespace-nowrap shrink-0"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        {/* Right: Address, Tap-to-Call, and Hours Table from SITE.hours */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-[32px] border border-[#C9A66B]/35 bg-[#FBF8F5] p-6 sm:p-8 space-y-6">
          <div className="space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#2A1A2D]">
              {SITE.clinic.name}
            </h2>
            <p className="text-base leading-relaxed text-[#7C6F72]">
              {SITE.clinic.fullAddress}
            </p>

            <a
              href={SITE.clinic.phoneHref}
              onClick={() =>
                trackEvent('phone_call_click', { section: 'location' })
              }
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#C9A66B]/40 bg-[#F6E7E4]/70 px-5 py-2.5 text-base font-medium text-[#2A1A2D] hover:bg-[#F6E7E4] tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#8C5A7A]" aria-hidden="true" />
              <span>{SITE.clinic.phoneDisplay}</span>
            </a>
          </div>

          <div className="border-t border-[#C9A66B]/25 pt-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#8C5A7A]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clinic Timings</span>
              </span>
              <span className="text-xs font-medium text-[#2A1A2D]">
                {status.headline}
              </span>
            </div>

            <dl className="divide-y divide-[#C9A66B]/20 text-sm">
              {SITE.hours.schedule.map((row) => (
                <div
                  key={row.day}
                  className="flex items-baseline justify-between gap-4 py-2"
                >
                  <dt className="font-medium text-[#2A1A2D]">{row.day}</dt>
                  <dd className="text-right text-[#7C6F72] tabular-nums">
                    {row.is24Hours ? 'Open 24 hours*' : row.displayHours}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="text-xs leading-relaxed text-[#7C6F72]">
              *Google lists Open 24 hours daily. Please confirm exact
              appointment timings with the clinic on WhatsApp or phone.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
