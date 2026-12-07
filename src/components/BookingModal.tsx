import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { BookingForm, type BookingPreset } from './BookingForm';

interface BookingModalProps {
  open: boolean;
  preset?: BookingPreset;
  onClose: () => void;
}

export function BookingModal({ open, preset, onClose }: BookingModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1A2D]/60 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[32px] border border-[#C9A66B]/35 bg-[#FBF8F5] p-6 sm:p-9 shadow-2xl"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#C9A66B]">
              Blossam Dental Care · Sikandra
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 font-display text-3xl sm:text-4xl font-normal text-[#2A1A2D]"
            >
              Book a Consultation
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C9A66B]/35 bg-[#FBF8F5] text-[#2A1A2D] hover:bg-[#F6E7E4] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <BookingForm
          preset={preset}
          idPrefix="modal-booking"
          onSuccessClose={onClose}
        />
      </div>
    </div>
  );
}
