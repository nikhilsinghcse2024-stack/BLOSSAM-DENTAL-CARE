import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, Phone, AlertCircle } from 'lucide-react';
import { SITE, type ServiceLineId } from '../data/site';
import { getTimeSlotsForDate, getTodayInputDateString } from '../lib/hours';
import { trackEvent } from '../lib/analytics';
import { Button } from './Button';

export interface BookingPreset {
  serviceLine?: ServiceLineId;
  treatment?: string;
  note?: string;
}

interface BookingFormProps {
  preset?: BookingPreset;
  onSuccessClose?: () => void;
  idPrefix?: string;
}

const SERVICE_LINE_LABELS: Record<ServiceLineId, string> = {
  dental: 'Dental',
  'skin-hair': 'Skin and Hair',
  kids: 'Kids Dentistry',
};

function normalizeIndianPhone(input: string): string | null {
  const digits = input.replace(/\D/g, '');
  let ten = digits;
  if (digits.length === 12 && digits.startsWith('91')) {
    ten = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    ten = digits.slice(1);
  }
  if (/^[6-9]\d{9}$/.test(ten)) {
    return ten;
  }
  return null;
}

export function BookingForm({
  preset,
  onSuccessClose,
  idPrefix = 'booking',
}: BookingFormProps) {
  const todayStr = getTodayInputDateString();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceLine, setServiceLine] = useState<ServiceLineId>(
    preset?.serviceLine ?? 'dental'
  );
  const [treatment, setTreatment] = useState(
    preset?.treatment ?? 'General Consultation / Not sure yet'
  );
  const [preferredDate, setPreferredDate] = useState(todayStr);
  const [preferredSlot, setPreferredSlot] = useState('');
  const [patientType, setPatientType] = useState<'New' | 'Existing'>('New');
  const [message, setMessage] = useState(preset?.note ?? '');
  const [honeypot, setHoneypot] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(
    null
  );
  const hiddenWaLinkRef = useRef<HTMLAnchorElement>(null);

  // Sync preset updates when user clicks a specific treatment or guide CTA
  useEffect(() => {
    if (preset?.serviceLine) setServiceLine(preset.serviceLine);
    if (preset?.treatment) setTreatment(preset.treatment);
    if (preset?.note) setMessage(preset.note);
  }, [preset]);

  const availableTreatments = useMemo(() => {
    const filtered = SITE.treatments.filter((t) =>
      serviceLine === 'kids'
        ? t.serviceLine === 'kids' || t.pillar === 'dental'
        : t.serviceLine === serviceLine
    );
    const names = filtered.map((t) => t.name);
    if (treatment && !names.includes(treatment)) {
      return [treatment, ...names, 'General Consultation / Not sure yet'];
    }
    return [...names, 'General Consultation / Not sure yet'];
  }, [serviceLine, treatment]);

  const timeSlots = useMemo(
    () => getTimeSlotsForDate(preferredDate),
    [preferredDate]
  );

  useEffect(() => {
    if (timeSlots.length > 0 && !timeSlots.some((s) => s.value === preferredSlot)) {
      setPreferredSlot(timeSlots[0].value);
    } else if (timeSlots.length === 0) {
      setPreferredSlot('');
    }
  }, [timeSlots, preferredSlot]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Honeypot bot check
    if (honeypot.trim() !== '') {
      setSubmittedWhatsappUrl(
        `https://wa.me/${SITE.clinic.whatsappNumber}`
      );
      return;
    }

    const cleanName = name.trim();
    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    const validPhone = normalizeIndianPhone(phone);
    if (!validPhone) {
      setErrorMsg(
        'Please enter a valid 10-digit Indian mobile number (starting with 6–9).'
      );
      return;
    }

    if (!preferredDate || preferredDate < todayStr) {
      setErrorMsg('Please choose today or a future date.');
      return;
    }

    // Simple client-side rate limit (20s cooldown)
    try {
      const lastSubmit = Number(sessionStorage.getItem('bdc_last_book_ts') || '0');
      if (Date.now() - lastSubmit < 20000) {
        setErrorMsg(
          'Your previous request was just recorded. Please wait a few seconds before sending another.'
        );
        return;
      }
      sessionStorage.setItem('bdc_last_book_ts', String(Date.now()));
    } catch {
      // Ignore storage restrictions
    }

    setSubmitting(true);

    const payload = {
      clinic: SITE.clinic.name,
      name: cleanName,
      phone: `+91 ${validPhone}`,
      serviceLine: SERVICE_LINE_LABELS[serviceLine],
      treatment,
      preferredDate,
      preferredSlot: preferredSlot || 'To be confirmed',
      patientType,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    trackEvent('book_submit', {
      serviceLine,
      treatment,
      patientType,
    });

    // Optional Google Apps Script webhook (silently handled if empty or CORS-opaque)
    if (SITE.integrations.bookingWebhookUrl) {
      try {
        await fetch(SITE.integrations.bookingWebhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } catch {
        // Proceed smoothly to WhatsApp handoff
      }
    }

    const waLines = [
      `Hello Blossam Dental Care, I would like to request an appointment:`,
      `• Name: ${payload.name}`,
      `• Phone: ${payload.phone}`,
      `• Service: ${payload.serviceLine}`,
      `• Concern / Treatment: ${payload.treatment}`,
      `• Preferred Date: ${payload.preferredDate}`,
      `• Preferred Slot: ${payload.preferredSlot}`,
      `• Patient Type: ${payload.patientType}`,
      payload.message ? `• Note: ${payload.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/${SITE.clinic.whatsappNumber}?text=${encodeURIComponent(
      waLines
    )}`;

    setSubmittedWhatsappUrl(waUrl);
    setSubmitting(false);

    // Trigger external WhatsApp link cleanly without window.open
    window.setTimeout(() => {
      hiddenWaLinkRef.current?.click();
    }, 80);
  };

  if (submittedWhatsappUrl) {
    return (
      <div className="rounded-[28px] border border-[#C9A66B]/40 bg-[#F6E7E4]/65 p-6 sm:p-8 text-center space-y-5">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#8C5A7A] text-[#FBF8F5]">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-3xl text-[#2A1A2D]">
            We will confirm your appointment on WhatsApp
          </h3>
          <p className="mx-auto max-w-md text-base text-[#7C6F72]">
            Your details are ready to send to {SITE.clinic.name}. If WhatsApp
            did not open automatically, tap the button below.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <a
            ref={hiddenWaLinkRef}
            href={submittedWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('whatsapp_click', { section: 'booking_success' })
            }
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#8C5A7A] px-6 py-2.5 text-sm font-medium text-[#FBF8F5] hover:bg-[#754764]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Continue on WhatsApp</span>
          </a>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setSubmittedWhatsappUrl(null);
              if (onSuccessClose) onSuccessClose();
            }}
          >
            {onSuccessClose ? 'Done' : 'Submit another request'}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field for spam bots */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Urgent Pain Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#C9A66B]/35 bg-[#F6E7E4]/65 px-4 py-3 text-sm text-[#2A1A2D]">
        <span className="inline-flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0 text-[#8C5A7A]" aria-hidden="true" />
          <span>{SITE.compliance.bookingUrgentNote}</span>
        </span>
        <a
          href={SITE.clinic.phoneHref}
          onClick={() =>
            trackEvent('phone_call_click', { section: 'booking_form' })
          }
          className="inline-flex items-center gap-1.5 font-medium text-[#8C5A7A] underline underline-offset-4 whitespace-nowrap shrink-0 tabular-nums"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{SITE.clinic.phoneDisplay}</span>
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-sm font-medium text-[#2A1A2D] mb-1.5"
          >
            Full Name *
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Priya Sharma"
            className="w-full min-h-[46px] rounded-2xl border border-[#C9A66B]/40 bg-[#FBF8F5] px-4 py-2.5 text-base text-[#2A1A2D] placeholder:text-[#7C6F72]/60 focus:border-[#8C5A7A] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-sm font-medium text-[#2A1A2D] mb-1.5"
          >
            Mobile Number (India) *
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            inputMode="numeric"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className="w-full min-h-[46px] rounded-2xl border border-[#C9A66B]/40 bg-[#FBF8F5] px-4 py-2.5 text-base text-[#2A1A2D] placeholder:text-[#7C6F72]/60 tabular-nums focus:border-[#8C5A7A] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-service`}
            className="block text-sm font-medium text-[#2A1A2D] mb-1.5"
          >
            Service Line
          </label>
          <select
            id={`${idPrefix}-service`}
            value={serviceLine}
            onChange={(e) => {
              const next = e.target.value as ServiceLineId;
              setServiceLine(next);
              setTreatment('General Consultation / Not sure yet');
            }}
            className="w-full min-h-[46px] rounded-2xl border border-[#C9A66B]/40 bg-[#FBF8F5] px-4 py-2.5 text-base text-[#2A1A2D] focus:border-[#8C5A7A] focus:outline-none"
          >
            <option value="dental">Dental</option>
            <option value="skin-hair">Skin and Hair</option>
            <option value="kids">Kids Dentistry</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-treatment`}
            className="block text-sm font-medium text-[#2A1A2D] mb-1.5"
          >
            Concern or Treatment
          </label>
          <select
            id={`${idPrefix}-treatment`}
            value={treatment}
            onChange={(e) => setTreatment(e.target.value)}
            className="w-full min-h-[46px] rounded-2xl border border-[#C9A66B]/40 bg-[#FBF8F5] px-4 py-2.5 text-base text-[#2A1A2D] focus:border-[#8C5A7A] focus:outline-none"
          >
            {availableTreatments.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-date`}
            className="block text-sm font-medium text-[#2A1A2D] mb-1.5"
          >
            Preferred Date
          </label>
          <input
            id={`${idPrefix}-date`}
            type="date"
            min={todayStr}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full min-h-[46px] rounded-2xl border border-[#C9A66B]/40 bg-[#FBF8F5] px-4 py-2.5 text-base text-[#2A1A2D] tabular-nums focus:border-[#8C5A7A] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-slot`}
            className="block text-sm font-medium text-[#2A1A2D] mb-1.5"
          >
            Preferred Time Slot
          </label>
          <select
            id={`${idPrefix}-slot`}
            value={preferredSlot}
            onChange={(e) => setPreferredSlot(e.target.value)}
            disabled={timeSlots.length === 0}
            className="w-full min-h-[46px] rounded-2xl border border-[#C9A66B]/40 bg-[#FBF8F5] px-4 py-2.5 text-base text-[#2A1A2D] tabular-nums focus:border-[#8C5A7A] focus:outline-none disabled:opacity-60"
          >
            {timeSlots.length === 0 ? (
              <option value="">Clinic closed on selected day</option>
            ) : (
              timeSlots.map((slot) => (
                <option key={slot.value} value={slot.value}>
                  {slot.label}
                </option>
              ))
            )}
          </select>
        </div>
      </div>

      <div>
        <span className="block text-sm font-medium text-[#2A1A2D] mb-1.5">
          Patient Type
        </span>
        <div className="flex gap-3">
          {(['New', 'Existing'] as const).map((type) => {
            const active = patientType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setPatientType(type)}
                aria-pressed={active}
                className={`min-h-[44px] flex-1 rounded-2xl border px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-[#2A1A2D] bg-[#2A1A2D] text-[#FBF8F5]'
                    : 'border-[#C9A66B]/40 bg-[#FBF8F5] text-[#2A1A2D] hover:bg-[#F6E7E4]/60'
                }`}
              >
                {type} Patient
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block text-sm font-medium text-[#2A1A2D] mb-1.5"
        >
          Message (Optional)
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Any comfort preference, child's age, or questions for the doctor..."
          className="w-full rounded-2xl border border-[#C9A66B]/40 bg-[#FBF8F5] px-4 py-2.5 text-base text-[#2A1A2D] placeholder:text-[#7C6F72]/60 focus:border-[#8C5A7A] focus:outline-none"
        />
      </div>

      {errorMsg && (
        <p
          role="alert"
          className="rounded-xl border border-[#754764]/30 bg-[#F6E7E4] px-4 py-2.5 text-sm font-medium text-[#754764]"
        >
          {errorMsg}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          className="w-full sm:w-auto"
        >
          {submitting ? 'Preparing request...' : 'Book via WhatsApp'}
        </Button>
        <p className="text-xs text-[#7C6F72]">
          {SITE.compliance.consultationFeePlaceholder}
        </p>
      </div>
    </form>
  );
}
