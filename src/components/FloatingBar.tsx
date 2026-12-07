import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { SITE } from '../data/site';
import { trackEvent } from '../lib/analytics';

interface FloatingBarProps {
  onOpenBooking: () => void;
}

export function FloatingBar({ onOpenBooking }: FloatingBarProps) {
  const whatsappHref = `https://wa.me/${SITE.clinic.whatsappNumber}?text=${encodeURIComponent(
    'Hello Blossam Dental Care, I would like to book an appointment.'
  )}`;

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Blossam Dental Care on WhatsApp"
        onClick={() => trackEvent('whatsapp_click', { section: 'floating_fab' })}
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 h-13 items-center gap-2.5 rounded-full border border-[#C9A66B]/45 bg-[#2A1A2D] px-5 text-sm font-medium text-[#FBF8F5] shadow-[0_14px_34px_rgba(42,26,45,0.22)] transition-transform hover:-translate-y-0.5 hover:bg-[#3a253e]"
      >
        <MessageCircle className="h-4 w-4 text-[#C9A66B]" aria-hidden="true" />
        <span>WhatsApp Clinic</span>
      </a>

      {/* Mobile Compact Sticky Bottom Bar: Call | Book | WhatsApp */}
      <div
        aria-label="Quick contact actions"
        className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#C9A66B]/30 bg-[#FBF8F5]/95 backdrop-blur-lg px-3 py-1.5"
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <a
            href={SITE.clinic.phoneHref}
            onClick={() =>
              trackEvent('phone_call_click', { section: 'mobile_bottom_bar' })
            }
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#C9A66B]/35 bg-[#FBF8F5] px-2 text-xs font-medium text-[#2A1A2D]"
          >
            <Phone className="h-3.5 w-3.5 text-[#8C5A7A]" aria-hidden="true" />
            <span>Call</span>
          </a>

          <button
            type="button"
            onClick={() => {
              trackEvent('cta_click', {
                label: 'mobile_bottom_book',
                section: 'mobile_bottom_bar',
              });
              onOpenBooking();
            }}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#8C5A7A] px-2 text-xs font-medium text-[#FBF8F5] cursor-pointer"
          >
            <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book</span>
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('whatsapp_click', { section: 'mobile_bottom_bar' })
            }
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#2A1A2D] px-2 text-xs font-medium text-[#FBF8F5]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#C9A66B]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
