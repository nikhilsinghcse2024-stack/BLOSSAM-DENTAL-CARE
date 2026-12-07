import { SITE } from '../data/site';
import { Section } from '../components/Section';
import { BookingForm, type BookingPreset } from '../components/BookingForm';

interface BookAppointmentProps {
  preset?: BookingPreset;
}

export function BookAppointment({ preset }: BookAppointmentProps) {
  return (
    <Section id="book" tone="petal" number="10" eyebrow="Book an Appointment">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5 space-y-5">
          <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[#2A1A2D]">
            Request your{' '}
            <span className="italic text-[#8C5A7A]">preferred time.</span>
          </h2>
          <p className="text-[17px] leading-relaxed text-[#7C6F72]">
            Choose Dental, Skin and Hair, or Kids Dentistry, select a convenient
            date, and send your request directly to our clinic on WhatsApp.
          </p>

          <div className="space-y-3 border-t border-[#C9A66B]/35 pt-5 text-sm text-[#7C6F72]">
            <p className="font-medium text-[#2A1A2D]">
              What happens after you submit?
            </p>
            <p>
              Our reception team checks doctor availability for your chosen slot
              and confirms directly on WhatsApp, keeping clinic wait times short.
            </p>
            <p className="text-xs">
              {SITE.hours.defaultAppointmentWindowWhen24h.note}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-[32px] border border-[#C9A66B]/35 bg-[#FBF8F5] p-6 sm:p-9">
          <BookingForm preset={preset} idPrefix="section-booking" />
        </div>
      </div>
    </Section>
  );
}
