import { SITE, type DaySchedule } from '../data/site';

export interface LiveClinicStatus {
  isOpenNow: boolean;
  is24HoursListing: boolean;
  headline: string;
  subline: string;
  todaySchedule: DaySchedule;
}

function getISTDate(now = new Date()): Date {
  // Convert to Asia/Kolkata reliably across client timezones
  const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  return new Date(istString);
}

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map((n) => parseInt(n, 10));
  return (Number.isFinite(h) ? h : 0) * 60 + (Number.isFinite(m) ? m : 0);
}

function formatTime12h(hour: number, minute: number): string {
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  const mm = String(minute).padStart(2, '0');
  return `${h12}:${mm} ${suffix}`;
}

export function getTodaySchedule(now = new Date()): DaySchedule {
  const ist = getISTDate(now);
  const dayIndex = ist.getDay();
  return (
    SITE.hours.schedule.find((s) => s.dayIndex === dayIndex) ??
    SITE.hours.schedule[0]
  );
}

export function getLiveClinicStatus(now = new Date()): LiveClinicStatus {
  const ist = getISTDate(now);
  const today = getTodaySchedule(now);

  if (!today.isOpen) {
    return {
      isOpenNow: false,
      is24HoursListing: false,
      headline: 'Closed today',
      subline: 'Leave a request and we will reply on WhatsApp',
      todaySchedule: today,
    };
  }

  if (today.is24Hours) {
    return {
      isOpenNow: true,
      is24HoursListing: true,
      headline: 'Open 24 hours (Google listing)',
      subline: 'Confirm appointment timings on WhatsApp',
      todaySchedule: today,
    };
  }

  const currentMinutes = ist.getHours() * 60 + ist.getMinutes();
  const openMin = parseMinutes(today.open);
  const closeMin = parseMinutes(today.close);
  const isOpenNow = currentMinutes >= openMin && currentMinutes <= closeMin;

  return {
    isOpenNow,
    is24HoursListing: false,
    headline: isOpenNow ? 'Open now' : 'Currently closed',
    subline: `${today.day}: ${today.displayHours}`,
    todaySchedule: today,
  };
}

export interface TimeSlotOption {
  value: string;
  label: string;
}

/**
 * Generates preferred time slots directly from SITE.hours.schedule for the chosen date.
 * If the selected day is marked 24 hours (Google default), it uses
 * SITE.hours.defaultAppointmentWindowWhen24h so visitors get sensible clinic slots.
 */
export function getTimeSlotsForDate(dateString: string): TimeSlotOption[] {
  let targetDate = getISTDate(new Date());
  if (dateString) {
    const parsed = new Date(`${dateString}T12:00:00`);
    if (!Number.isNaN(parsed.getTime())) {
      targetDate = parsed;
    }
  }

  const dayIndex = targetDate.getDay();
  const schedule =
    SITE.hours.schedule.find((s) => s.dayIndex === dayIndex) ??
    SITE.hours.schedule[0];

  if (!schedule.isOpen) {
    return [];
  }

  const slots: TimeSlotOption[] = [];

  if (schedule.is24Hours) {
    const { startHour, endHour, intervalMinutes } =
      SITE.hours.defaultAppointmentWindowWhen24h;
    for (
      let mins = startHour * 60;
      mins < endHour * 60;
      mins += intervalMinutes
    ) {
      const h1 = Math.floor(mins / 60);
      const m1 = mins % 60;
      const nextMins = mins + intervalMinutes;
      const h2 = Math.floor(nextMins / 60);
      const m2 = nextMins % 60;
      const label = `${formatTime12h(h1, m1)} – ${formatTime12h(h2, m2)}`;
      slots.push({ value: label, label });
    }
    return slots;
  }

  const openMin = parseMinutes(schedule.open);
  const closeMin = parseMinutes(schedule.close);
  const step = 60;

  for (let mins = openMin; mins + step <= closeMin; mins += step) {
    const h1 = Math.floor(mins / 60);
    const m1 = mins % 60;
    const h2 = Math.floor((mins + step) / 60);
    const m2 = (mins + step) % 60;
    const label = `${formatTime12h(h1, m1)} – ${formatTime12h(h2, m2)}`;
    slots.push({ value: label, label });
  }

  return slots;
}

export function getTodayInputDateString(): string {
  const ist = getISTDate(new Date());
  const y = ist.getFullYear();
  const m = String(ist.getMonth() + 1).padStart(2, '0');
  const d = String(ist.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
