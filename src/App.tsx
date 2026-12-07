import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { SITE } from './data/site';
import { trackEvent } from './lib/analytics';
import { useMotionConfig } from './hooks/useMotionConfig';
import { Navbar } from './components/Navbar';
import { BookingModal } from './components/BookingModal';
import { type BookingPreset } from './components/BookingForm';
import { FloatingBar } from './components/FloatingBar';
import { Hero } from './sections/Hero';
import { MarqueeStrip } from './sections/MarqueeStrip';
import { OurApproach } from './sections/OurApproach';
import { TwoPillars } from './sections/TwoPillars';
import { KidsDentistry } from './sections/KidsDentistry';
import { SkinAesthetics } from './sections/SkinAesthetics';
import { SmileSkinGuide } from './sections/SmileSkinGuide';
import { FirstVisit } from './sections/FirstVisit';
import { Doctors } from './sections/Doctors';
import { TrustBand } from './sections/TrustBand';
import { PatientVoices } from './sections/PatientVoices';
import { CareTips } from './sections/CareTips';
import { BookAppointment } from './sections/BookAppointment';
import { FAQ } from './sections/FAQ';
import { Location } from './sections/Location';
import { Footer } from './sections/Footer';

export default function App() {
  const { prefersReducedMotion } = useMotionConfig();
  const lenisRef = useRef<Lenis | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState<BookingPreset | undefined>(
    undefined
  );

  // Initialize Lenis smooth scroll on desktop/standard motion
  useEffect(() => {
    if (prefersReducedMotion) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  // Keep JSON-LD openingHoursSpecification synced with SITE.hours.schedule
  useEffect(() => {
    const script = document.getElementById('clinic-jsonld');
    if (!script) return;
    try {
      const json = JSON.parse(script.textContent || '{}');
      json.openingHoursSpecification = SITE.hours.schedule
        .filter((d) => d.isOpen)
        .map((d) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: d.day,
          opens: d.is24Hours ? '00:00' : d.open,
          closes: d.is24Hours ? '23:59' : d.close,
        }));
      script.textContent = JSON.stringify(json);
    } catch {
      // Preserve initial JSON-LD if parsing fails
    }
  }, []);

  const handleOpenBooking = useCallback((preset?: BookingPreset) => {
    setBookingPreset(preset);
    setModalOpen(true);
    trackEvent('book_open', {
      serviceLine: preset?.serviceLine ?? 'dental',
      treatment: preset?.treatment,
    });
  }, []);

  const handleScrollTo = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -76 });
    } else {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FBF8F5] text-[#2A1A2D]">
        {/* Subtle full-page organic film-grain texture */}
        <div aria-hidden="true" className="film-grain fixed inset-0 z-30" />

        {/* Keyboard skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#2A1A2D] focus:px-5 focus:py-2.5 focus:text-sm focus:text-[#FBF8F5]"
        >
          Skip to main content
        </a>

        <Navbar onOpenBooking={handleOpenBooking} onScrollTo={handleScrollTo} />

        <main id="main-content">
          <Hero onOpenBooking={handleOpenBooking} onScrollTo={handleScrollTo} />
          <MarqueeStrip />
          <OurApproach />
          <TwoPillars onOpenBooking={handleOpenBooking} />
          <KidsDentistry onOpenBooking={handleOpenBooking} />
          <SkinAesthetics onOpenBooking={handleOpenBooking} />
          <SmileSkinGuide onOpenBooking={handleOpenBooking} />
          <FirstVisit />
          <Doctors onOpenBooking={handleOpenBooking} />
          <TrustBand />
          <PatientVoices />
          <CareTips />
          <BookAppointment preset={bookingPreset} />
          <FAQ />
          <Location />
        </main>

        <Footer onScrollTo={handleScrollTo} />

        <FloatingBar onOpenBooking={() => handleOpenBooking()} />

        <BookingModal
          open={modalOpen}
          preset={bookingPreset}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
