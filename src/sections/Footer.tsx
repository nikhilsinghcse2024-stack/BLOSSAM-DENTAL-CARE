import { MessageCircle, Phone } from 'lucide-react';
import { SITE } from '../data/site';
import { getTodaySchedule } from '../lib/hours';
import { trackEvent } from '../lib/analytics';
import { BlossomLogoPill } from '../components/BlossomLogoMark';

interface FooterProps {
  onScrollTo: (id: string) => void;
}

export function Footer({ onScrollTo }: FooterProps) {
  const today = getTodaySchedule();
  const whatsappHref = `https://wa.me/${SITE.clinic.whatsappNumber}?text=${encodeURIComponent(
    'Hello Blossam Dental Care, I have a question regarding an appointment.'
  )}`;

  return (
    <footer className="bg-[#2A1A2D] pt-16 pb-24 md:pb-14 text-[#FBF8F5]">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#C9A66B]/25 pb-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <BlossomLogoPill />
              <span className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-[#FBF8F5]">
                {SITE.clinic.name}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#F6E7E4]/80">
              {SITE.clinic.fullAddress}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={SITE.clinic.phoneHref}
                onClick={() =>
                  trackEvent('phone_call_click', { section: 'footer' })
                }
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#C9A66B]/40 px-4 py-2 text-sm text-[#FBF8F5] hover:bg-[#FBF8F5]/10 tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#C9A66B]" aria-hidden="true" />
                <span>{SITE.clinic.phoneDisplay}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', { section: 'footer' })
                }
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#8C5A7A] px-4 py-2 text-sm text-[#FBF8F5] hover:bg-[#754764]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#C9A66B]">
              Quick Links
            </p>
            <ul className="space-y-2 text-sm text-[#F6E7E4]/85">
              {[
                { id: 'approach', label: 'Our Approach' },
                { id: 'pillars', label: 'Dental & Skin Care' },
                { id: 'kids', label: 'Kids Dentistry' },
                { id: 'guide', label: 'Smile & Skin Guide' },
                { id: 'doctors', label: 'Doctors' },
                { id: 'voices', label: 'Patient Voices' },
                { id: 'faq', label: 'Common Questions' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onScrollTo(link.id);
                    }}
                    className="hover:text-[#C9A66B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#C9A66B]">
              Hours &amp; Ratings
            </p>
            <p className="text-sm text-[#F6E7E4]/85">
              Today ({today.day}):{' '}
              {today.is24Hours
                ? 'Open 24 hours (Google listing — confirm appointment timings)'
                : today.displayHours}
            </p>
            <p className="text-sm text-[#F6E7E4]/85 tabular-nums">
              {SITE.clinic.googleRating} Google Rating · {SITE.clinic.reviewCount}{' '}
              Reviews
            </p>
            <p className="text-xs text-[#C9A66B]/90">
              {SITE.clinic.emailTodo}
            </p>
          </div>
        </div>

        {/* Healthcare Compliance Disclaimer */}
        <div className="mt-8 space-y-4 text-xs leading-relaxed text-[#F6E7E4]/75">
          <p className="rounded-2xl border border-[#C9A66B]/25 bg-[#FBF8F5]/[0.04] px-4 py-3 text-[#F6E7E4]/90">
            {SITE.compliance.medicalDisclaimer}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p>
              © {new Date().getFullYear()} {SITE.clinic.name}, Sikandra, Agra.
            </p>
            <p>All treatment lists, fees, and clinician credentials marked placeholder must be confirmed with the clinic.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
