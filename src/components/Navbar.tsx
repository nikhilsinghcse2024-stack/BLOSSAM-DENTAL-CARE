import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X, MessageCircle } from 'lucide-react';
import { SITE, type ServiceLineId } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { BlossomLogoPill } from './BlossomLogoMark';
import { Button } from './Button';

interface NavbarProps {
  onOpenBooking: (preset?: {
    serviceLine?: ServiceLineId;
    treatment?: string;
    note?: string;
  }) => void;
  onScrollTo: (id: string) => void;
}

const NAV_LINKS = [
  { id: 'approach', label: 'Approach' },
  { id: 'pillars', label: 'Treatments' },
  { id: 'guide', label: 'Smile Guide' },
  { id: 'doctors', label: 'Doctors' },
  { id: 'voices', label: 'Reviews' },
];

export function Navbar({ onOpenBooking, onScrollTo }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    onScrollTo(id);
  };

  const whatsappHref = `https://wa.me/${SITE.clinic.whatsappNumber}?text=${encodeURIComponent(
    'Hello Blossam Dental Care, I would like to enquire about an appointment.'
  )}`;

  return (
    <>
      {/* Floating Glass Navbar */}
      <header id="top" className="sticky top-0 z-40 px-3 pt-2.5 sm:px-6 sm:pt-3">
        <div
          className={`mx-auto flex max-w-[1220px] items-center justify-between gap-2 sm:gap-6 rounded-full border px-2.5 py-1.5 sm:px-4 sm:py-2 transition-all duration-300 ${
            scrolled
              ? 'border-[#C9A66B]/35 bg-[#FBF8F5]/88 backdrop-blur-xl shadow-[0_10px_30px_rgba(42,26,45,0.07)]'
              : 'border-[#C9A66B]/25 bg-[#FBF8F5]/75 backdrop-blur-md'
          }`}
        >
          {/* Brand Zone: Pill + clinic name visible on all viewports */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Blossam Dental Care — Back to top"
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 rounded-full pr-1"
          >
            <BlossomLogoPill />
            <span className="font-display text-[15px] leading-[1.08] sm:text-lg lg:text-xl sm:leading-none font-medium tracking-tight text-[#2A1A2D] sm:whitespace-nowrap shrink-0">
              <span className="block sm:inline">Blossam </span>
              <span className="block sm:inline">Dental Care</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-4 lg:gap-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="text-[13px] lg:text-sm font-medium text-[#7C6F72] transition-colors hover:text-[#2A1A2D] whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Zone: Single primary CTA + mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="primary"
              size="sm"
              magnetic
              onClick={() => {
                trackEvent('cta_click', {
                  label: 'book_appointment',
                  section: 'navbar',
                });
                onOpenBooking();
              }}
              className="px-3.5 text-xs sm:px-5 sm:text-sm"
            >
              <span className="sm:hidden">Book Visit</span>
              <span className="hidden sm:inline">Book Appointment</span>
            </Button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A66B]/30 bg-[#FBF8F5] text-[#2A1A2D] transition-colors hover:bg-[#F6E7E4] md:hidden shrink-0 cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#2A1A2D] px-6 py-6 text-[#FBF8F5] md:hidden"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BlossomLogoPill className="bg-[#FBF8F5]" />
              <span className="font-display text-xl text-[#FBF8F5]">
                {SITE.clinic.name}
              </span>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A66B]/35 text-[#FBF8F5] hover:bg-[#FBF8F5]/10 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-3">
            {[
              ...NAV_LINKS,
              { id: 'faq', label: 'Questions' },
              { id: 'location', label: 'Location & Hours' },
            ].map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className="flex items-baseline gap-4 border-b border-[#FBF8F5]/10 py-3 font-display text-3xl text-[#FBF8F5] transition-colors hover:text-[#C9A66B]"
              >
                <span className="font-sans text-xs tracking-[0.16em] text-[#C9A66B] tabular-nums">
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="space-y-3 border-t border-[#FBF8F5]/15 pt-5">
            <div className="grid grid-cols-2 gap-3">
              <a
                href={SITE.clinic.phoneHref}
                onClick={() =>
                  trackEvent('phone_call_click', { section: 'mobile_menu' })
                }
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#C9A66B]/40 px-4 py-2.5 text-sm font-medium text-[#FBF8F5]"
              >
                <Phone className="h-4 w-4 text-[#C9A66B]" aria-hidden="true" />
                <span>Call Clinic</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', { section: 'mobile_menu' })
                }
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#8C5A7A] px-4 py-2.5 text-sm font-medium text-[#FBF8F5]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
            <p className="text-center text-xs text-[#F6E7E4]/75">
              {SITE.clinic.landmark}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
