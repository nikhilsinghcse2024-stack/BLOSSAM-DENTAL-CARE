/**
 * ============================================================================
 * BLOSSAM DENTAL CARE — SINGLE SOURCE OF TRUTH FOR ALL CLINIC CONTENT
 * ============================================================================
 * Edit this file to update clinic timings, doctors, treatments, fees,
 * placeholders, reviews, FAQs, webhook URL, and compliance flags.
 *
 * TODO / COMPLIANCE CHECK BEFORE LAUNCH:
 * Check applicable Dental Council of India (DCI) and medical advertising
 * guidelines before publishing this website. Avoid superlatives, result
 * guarantees, or unverified claims.
 */

export type ServiceLineId = 'dental' | 'skin-hair' | 'kids';

export interface DaySchedule {
  day: string;
  shortDay: string;
  /** 0 = Sunday .. 6 = Saturday */
  dayIndex: number;
  isOpen: boolean;
  is24Hours: boolean;
  /** 24h format HH:MM, e.g. "09:30" */
  open: string;
  /** 24h format HH:MM, e.g. "20:00" */
  close: string;
  displayHours: string;
}

export interface TreatmentItem {
  id: string;
  pillar: 'dental' | 'skin-hair';
  serviceLine: ServiceLineId;
  name: string;
  shortNote: string;
  whatToExpect: string;
  durationNote: string;
  feeNote: string;
  isPlaceholder: boolean;
  confirmLabel: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  imageSrc?: string;
  imagePlaceholderLabel: string;
  bio: string;
  qualification: string;
  experience: string;
  registrationNumber: string;
  focusAreas: string[];
  isPlaceholder: boolean;
  bookLabel: string;
  defaultServiceLine: ServiceLineId;
}

export interface ReviewItem {
  id: string;
  category:
    | 'Dental Experience'
    | 'Skin Care'
    | 'Braces and Laser'
    | 'Scaling and Polishing'
    | 'Kids and Family';
  reviewerName: string;
  reviewerNameTodo: boolean;
  rating: number;
  text: string;
  sourceLabel: string;
}

export interface CareTipItem {
  id: string;
  category: 'Dental' | 'Skin & Sun' | 'After Your Visit';
  title: string;
  detail: string;
  isPlaceholder?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isPlaceholder?: boolean;
}

/**
 * TODO: Confirm real clinic and appointment timings with the owner before launch.
 * Google lists "Open 24 hours" every day, which may not reflect routine
 * consultation and appointment hours. Updating `schedule` below automatically
 * updates the live status badge, location hours table, JSON-LD, and booking
 * time-slot dropdown.
 */
const DEFAULT_24H_SCHEDULE: DaySchedule[] = [
  {
    day: 'Monday',
    shortDay: 'Mon',
    dayIndex: 1,
    isOpen: true,
    is24Hours: true,
    open: '00:00',
    close: '23:59',
    displayHours: 'Open 24 hours (Google listing — confirm appointment timings)',
  },
  {
    day: 'Tuesday',
    shortDay: 'Tue',
    dayIndex: 2,
    isOpen: true,
    is24Hours: true,
    open: '00:00',
    close: '23:59',
    displayHours: 'Open 24 hours (Google listing — confirm appointment timings)',
  },
  {
    day: 'Wednesday',
    shortDay: 'Wed',
    dayIndex: 3,
    isOpen: true,
    is24Hours: true,
    open: '00:00',
    close: '23:59',
    displayHours: 'Open 24 hours (Google listing — confirm appointment timings)',
  },
  {
    day: 'Thursday',
    shortDay: 'Thu',
    dayIndex: 4,
    isOpen: true,
    is24Hours: true,
    open: '00:00',
    close: '23:59',
    displayHours: 'Open 24 hours (Google listing — confirm appointment timings)',
  },
  {
    day: 'Friday',
    shortDay: 'Fri',
    dayIndex: 5,
    isOpen: true,
    is24Hours: true,
    open: '00:00',
    close: '23:59',
    displayHours: 'Open 24 hours (Google listing — confirm appointment timings)',
  },
  {
    day: 'Saturday',
    shortDay: 'Sat',
    dayIndex: 6,
    isOpen: true,
    is24Hours: true,
    open: '00:00',
    close: '23:59',
    displayHours: 'Open 24 hours (Google listing — confirm appointment timings)',
  },
  {
    day: 'Sunday',
    shortDay: 'Sun',
    dayIndex: 0,
    isOpen: true,
    is24Hours: true,
    open: '00:00',
    close: '23:59',
    displayHours: 'Open 24 hours (Google listing — confirm appointment timings)',
  },
];

export const SITE = {
  clinic: {
    name: 'Blossam Dental Care',
    shortLocation: 'Pashchimpuri Road, Sikandra, Agra',
    landmark: 'Opposite Taygi Market, Pashchimpuri Road',
    fullAddress:
      '05, 116, Pashchimpuri Road, Delhi Gate, Opposite Taygi Market, Narain Vihar, Pashchimpuri Crossing, Sikandra, Agra, Uttar Pradesh 282007',
    phoneDisplay: '+91 95991 13572',
    phoneHref: 'tel:+919599113572',
    whatsappNumber: '919599113572',
    emailTodo: 'TODO: Add official clinic email if used',
    googleRating: 4.9,
    reviewCount: 113,
    // TODO: Replace with exact Google Business Profile reviews link
    googleReviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=Blossam+Dental+Care+Pashchimpuri+Road+Sikandra+Agra',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Blossam+Dental+Care+Pashchimpuri+Road+Sikandra+Agra+282007',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Blossam+Dental+Care,+Pashchimpuri+Road,+Sikandra,+Agra,+Uttar+Pradesh+282007&output=embed',
  },

  compliance: {
    // Enable only if permitted, with written patient consent
    showBeforeAfterGallery: false,
    beforeAfterNote: 'Enable only if permitted, with written patient consent.',
    medicalDisclaimer:
      'Information on this website is for general awareness and is not a substitute for professional medical or dental advice. Treatment decisions are made after clinical examination.',
    guideDisclaimer: 'General information only, not a diagnosis.',
    urgentPainNotice:
      'If you have severe pain, swelling or fever, please call the clinic now.',
    bookingUrgentNote: 'For urgent pain, please call the clinic directly.',
    consultationFeePlaceholder: 'Consultation fee: Rs XXX (Placeholder — confirm with clinic)',
  },

  integrations: {
    // TODO: Paste your deployed Google Apps Script Web App URL to log appointments to Google Sheets
    bookingWebhookUrl: '',
    // Optional: Set VITE_ENABLE_GEMINI_GUIDE=true (and GEMINI_API_KEY in server Secrets) for AI phrasing enhancement
    enableGeminiGuideEnhancement: true,
  },

  hours: {
    todoNote:
      'TODO: Confirm real clinic and appointment timings with the owner before launch.',
    timezoneLabel: 'IST (Agra)',
    // When Google lists 24 hours, these appointment slots are offered until clinic-specific hours are confirmed
    defaultAppointmentWindowWhen24h: {
      startHour: 9,
      endHour: 20,
      intervalMinutes: 60,
      note: 'Google lists 24 hours; appointment slot confirmation will be shared on WhatsApp.',
    },
    schedule: DEFAULT_24H_SCHEDULE,
  },

  mediaPlaceholders: {
    heroClinic: {
      src: '', // TODO: Replace with high-res bright interior photo of Blossam Dental Care
      label: 'Placeholder — Bright clinic reception & natural light interior photo',
      aspectRatio: '4/5' as const,
    },
    approachClinic: {
      src: '', // TODO: Replace with calm consultation room photo
      label: 'Placeholder — Quiet consultation room photo',
      aspectRatio: '3/4' as const,
    },
    kidsCorner: {
      src: '', // TODO: Replace with child-friendly consultation photo (with consent)
      label: 'Placeholder — Child-friendly dental consultation space',
      aspectRatio: '4/3' as const,
    },
    skinSuite: {
      src: '', // TODO: Replace with skin & aesthetics suite photo
      label: 'Placeholder — Skin & aesthetics treatment room photo',
      aspectRatio: '4/5' as const,
    },
  },

  approachPrinciples: [
    {
      numeral: '01',
      title: 'Clean, peaceful and welcoming space',
      description:
        'Patients consistently describe a calm, well-managed clinic environment designed to help you feel settled from the moment you arrive.',
    },
    {
      numeral: '02',
      title: 'Doctors who listen and explain clearly',
      description:
        'Every concern is discussed without rush. Your doctor walks you through findings and options step by step so you always understand your care.',
    },
    {
      numeral: '03',
      title: 'Polite, attentive team and short waits',
      description:
        'Friendly staff guide you smoothly through check-in and consultations, with thoughtful scheduling aimed at keeping waiting times short.',
    },
    {
      numeral: '04',
      title: 'Comfortable for the whole family',
      description:
        'From gentle children’s visits with Dr. Garima to attentive skin and hair sessions, care is tailored to put both first-time visitors and kids at ease.',
    },
  ],

  marqueeItems: [
    'General Dentistry',
    'Scaling & Polishing',
    'Braces & Alignment',
    'Kids Dentistry',
    'Root Canal Consultation',
    'Implants & Crowns',
    'Smile Design',
    'Skin Care & Facials',
    'Pigmentation Care',
    'Laser Hair Removal',
    'Hair Care Consultations',
  ],

  treatments: [
    // Dental Care (All marked placeholder — confirm with clinic)
    {
      id: 'general-dentistry',
      pillar: 'dental',
      serviceLine: 'dental',
      name: 'General Dentistry',
      shortNote: 'Check-ups, scaling and polishing, and tooth-coloured fillings.',
      whatToExpect:
        'A calm visual examination of teeth and gums, gentle plaque and tartar scaling and polishing where needed, and clear guidance on any cavities or preventive steps.',
      durationNote: 'Typical visit: ~20–40 mins (confirm with clinic)',
      feeNote: 'Consultation fee: Rs XXX (Placeholder — confirm with clinic)',
      isPlaceholder: true,
      confirmLabel: 'Placeholder — confirm scope & fees with clinic',
    },
    {
      id: 'braces',
      pillar: 'dental',
      serviceLine: 'dental',
      name: 'Braces',
      shortNote: 'Orthodontic alignment assessment for teens and adults.',
      whatToExpect:
        'Evaluation of tooth alignment and bite, discussion of suitable orthodontic options, expected visit intervals, and oral hygiene care during treatment.',
      durationNote: 'Initial assessment: ~30 mins (confirm with clinic)',
      feeNote: 'Consultation fee: Rs XXX (Placeholder — confirm with clinic)',
      isPlaceholder: true,
      confirmLabel: 'Placeholder — confirm options with clinic',
    },
    {
      id: 'kids-dentistry',
      pillar: 'dental',
      serviceLine: 'kids',
      name: 'Kids Dentistry',
      shortNote: 'Patient, child-friendly dental check-ups and preventive care.',
      whatToExpect:
        'Unrushed introduction to the dental chair in gentle, soft-spoken language so children feel safe, followed by a check of milk and permanent teeth.',
      durationNote: 'Typical visit: ~20–30 mins (confirm with clinic)',
      feeNote: 'Consultation fee: Rs XXX (Placeholder — confirm with clinic)',
      isPlaceholder: true,
      confirmLabel: 'Placeholder — confirm scope with clinic',
    },
    {
      id: 'root-canal',
      pillar: 'dental',
      serviceLine: 'dental',
      name: 'Root Canal',
      shortNote: 'Clinical evaluation for deep tooth decay or sensitivity.',
      whatToExpect:
        'Examination and imaging (as advised) to check tooth nerve health, clear explanation of whether root canal care is suitable, and discussion of comfort measures.',
      durationNote: 'Assessment & plan: ~30 mins (confirm with clinic)',
      feeNote: 'Consultation fee: Rs XXX (Placeholder — confirm with clinic)',
      isPlaceholder: true,
      confirmLabel: 'Placeholder — confirm protocol with clinic',
    },
    {
      id: 'implants-crowns',
      pillar: 'dental',
      serviceLine: 'dental',
      name: 'Implants and Crowns',
      shortNote: 'Restorative consultations for missing or weakened teeth.',
      whatToExpect:
        'Assessment of bite, gum health, and supporting bone to discuss crown materials or implant suitability, timelines, and hygiene care.',
      durationNote: 'Consultation: ~30 mins (confirm with clinic)',
      feeNote: 'Consultation fee: Rs XXX (Placeholder — confirm with clinic)',
      isPlaceholder: true,
      confirmLabel: 'Placeholder — confirm options with clinic',
    },
    {
      id: 'smile-design',
      pillar: 'dental',
      serviceLine: 'dental',
      name: 'Smile Design',
      shortNote: 'Aesthetic dental planning tailored to facial harmony.',
      whatToExpect:
        'Discussion of what you would like to refine about your teeth, clinical assessment of enamel and gums, and a realistic review of suitable options.',
      durationNote: 'Consultation: ~30–40 mins (confirm with clinic)',
      feeNote: 'Consultation fee: Rs XXX (Placeholder — confirm with clinic)',
      isPlaceholder: true,
      confirmLabel: 'Placeholder — confirm scope with clinic',
    },
    // Skin and Hair (All marked placeholder — confirm with clinic)
    {
      id: 'skin-care-facials',
      pillar: 'skin-hair',
      serviceLine: 'skin-hair',
      name: 'Skin Care and Facials',
      shortNote: 'Step-by-step skin assessments and gentle clinic facials.',
      whatToExpect:
        'Your aesthetician reviews your skin type, current routine, and sensitivity before explaining every step of a calm, tailored clinic facial.',
      durationNote: 'Typical session: ~30–50 mins (confirm with clinic)',
      feeNote: 'Consultation fee: Rs XXX (Placeholder — confirm with clinic)',
      isPlaceholder: true,
      confirmLabel: 'Placeholder — confirm menu with clinic',
    },
    {
      id: 'pigmentation-care',
      pillar: 'skin-hair',
      serviceLine: 'skin-hair',
      name: 'Pigmentation Care',
      shortNote: 'Clinical evaluation for uneven tone and sun spots.',
      whatToExpect:
        'Careful examination of pigmentation patterns, discussion of sun protection and home care habits, and an overview of clinic options suited to your skin.',
      durationNote: 'Consultation: ~25–30 mins (confirm with clinic)',
      feeNote: 'Consultation fee: Rs XXX (Placeholder — confirm with clinic)',
      isPlaceholder: true,
      confirmLabel: 'Placeholder — confirm protocol with clinic',
    },
    {
      id: 'laser-hair-removal',
      pillar: 'skin-hair',
      serviceLine: 'skin-hair',
      name: 'Laser Hair Removal',
      shortNote: 'Guided consultations and sessions for unwanted hair reduction.',
      whatToExpect:
        'Assessment of skin tone, hair type, and medical history, patch-test discussion where appropriate, and a clear explanation of session spacing and aftercare.',
      durationNote: 'Varies by area (confirm with clinic)',
      feeNote: 'Consultation fee: Rs XXX (Placeholder — confirm with clinic)',
      isPlaceholder: true,
      confirmLabel: 'Placeholder — confirm details with clinic',
    },
    {
      id: 'hair-care',
      pillar: 'skin-hair',
      serviceLine: 'skin-hair',
      name: 'Hair Care',
      shortNote: 'Scalp and hair-thinning consultations.',
      whatToExpect:
        'Discussion of hair-fall history, lifestyle, and scalp health, followed by practical guidance and clinical options appropriate for your needs.',
      durationNote: 'Consultation: ~25 mins (confirm with clinic)',
      feeNote: 'Consultation fee: Rs XXX (Placeholder — confirm with clinic)',
      isPlaceholder: true,
      confirmLabel: 'Placeholder — confirm scope with clinic',
    },
  ] as TreatmentItem[],

  firstVisit: {
    steps: [
      {
        number: '01',
        title: 'Book your preferred slot',
        description:
          'Request a Dental, Kids, or Skin & Hair consultation online or via WhatsApp. Our staff confirms your timing directly so waiting stays minimal.',
      },
      {
        number: '02',
        title: 'Unhurried consultation & examination',
        description:
          'Meet Dr. Garima or our skin specialist in a calm, clean room. We listen to your concerns first before any clinical examination.',
      },
      {
        number: '03',
        title: 'Your plan explained clearly',
        description:
          'Findings, suitable options, expected visits, and transparent placeholder-verified fee estimates are explained in plain language before you decide.',
      },
      {
        number: '04',
        title: 'Thoughtful follow-up',
        description:
          'Simple written aftercare guidance and easy WhatsApp check-ins for recovery questions or your next scheduled visit.',
      },
    ],
    whatToBring: [
      'Previous dental X-rays, skin prescriptions, or medical reports (if any)',
      'A list of current medicines or skincare products you use',
      'A valid photo ID (for clinic registration)',
    ],
  },

  doctors: [
    {
      id: 'dr-garima',
      name: 'Dr. Garima',
      role: 'Dental Surgeon',
      imageSrc: '', // TODO: Add verified portrait photograph of Dr. Garima
      imagePlaceholderLabel: 'Placeholder — Portrait photo of Dr. Garima',
      bio: 'Patients remember Dr. Garima for her soft-spoken, patient manner, clear explanations, and gentle approach with both adults and young children.',
      qualification: 'TODO: Confirm exact degree (e.g., BDS / MDS) with clinic',
      experience: 'TODO: Confirm years of clinical experience',
      registrationNumber: 'TODO: Confirm State Dental Council registration number',
      focusAreas: ['General & Preventive Dentistry', 'Kids Dentistry', 'Patient Education'],
      isPlaceholder: false,
      bookLabel: 'Book with Dr. Garima',
      defaultServiceLine: 'dental',
    },
    {
      id: 'skin-specialist',
      name: 'Skin and Aesthetics Specialist — name to be confirmed',
      role: 'Aesthetician / Skin & Laser Care',
      imageSrc: '', // TODO: Add verified name and portrait photo with clinic consent
      imagePlaceholderLabel: 'Placeholder — Portrait photo of Skin Specialist',
      bio: 'Praised in patient feedback for attentive, step-by-step explanations and a gentle, professional approach during pigmentation and laser hair sessions.',
      qualification: 'TODO: Confirm name, credentials & certifications with clinic',
      experience: 'TODO: Confirm years of experience',
      registrationNumber: 'TODO: Confirm registration / certification ID if applicable',
      focusAreas: ['Skin Care & Facials', 'Pigmentation Assessment', 'Laser Hair Removal'],
      isPlaceholder: true,
      bookLabel: 'Book Skin Consultation',
      defaultServiceLine: 'skin-hair',
    },
  ] as DoctorProfile[],

  trustStats: [
    { value: '4.9', label: 'Google rating' },
    { value: '113', label: 'patient reviews' },
    { value: 'Dental + Skin Care', label: 'under one calm roof' },
  ],

  reviews: [
    {
      id: 'rev-1',
      category: 'Dental Experience',
      reviewerName: 'Google Reviewer',
      reviewerNameTodo: true,
      rating: 5,
      text: 'The environment was clean, peaceful, and welcoming, making me feel comfortable from the moment I arrived. The doctor was highly skilled, kind, and explained everything clearly with great patience. The staff was friendly, polite, and always ready to help.',
      sourceLabel: 'Google Review',
    },
    {
      id: 'rev-2',
      category: 'Skin Care',
      reviewerName: 'Google Reviewer',
      reviewerNameTodo: true,
      rating: 5,
      text: 'I had a wonderful experience with my aesthetician. She was professional, knowledgeable, and made me feel comfortable throughout the entire treatment. She carefully explained every step, paid attention to my skin\'s needs.',
      sourceLabel: 'Google Review',
    },
    {
      id: 'rev-3',
      category: 'Braces and Laser',
      reviewerName: 'Google Reviewer',
      reviewerNameTodo: true,
      rating: 5,
      text: 'I had a fantastic experience today! Getting my braces and laser hair removal done went so smoothly, and the doctor and her team made me feel completely comfortable the whole time. Thank you for the incredible care and service!',
      sourceLabel: 'Google Review',
    },
    {
      id: 'rev-4',
      category: 'Scaling and Polishing',
      reviewerName: 'Sumit',
      reviewerNameTodo: false,
      rating: 5,
      text: 'Doctor is very sweet, knowledgeable, and experienced. ... Lastly, the place was clean, well managed, less wait time.',
      sourceLabel: 'Google Review',
    },
    {
      id: 'rev-5',
      category: 'Kids and Family',
      reviewerName: 'Google Reviewer',
      reviewerNameTodo: true,
      rating: 5,
      text: 'Dr. Garima is one of the wonderful doctor I have ever seen. She is polite, humble & very soft spoken. She knows how to handle the kids. I just got the treatment for my son & experience is superb.',
      sourceLabel: 'Google Review',
    },
  ] as ReviewItem[],

  careTips: [
    {
      id: 'tip-brushing',
      category: 'Dental',
      title: 'Brush twice daily with a soft bristle brush',
      detail:
        'Spend two gentle minutes morning and night using light circular strokes along the gumline rather than hard scrubbing.',
    },
    {
      id: 'tip-flossing',
      category: 'Dental',
      title: 'Clean between teeth once a day',
      detail:
        'Interdental cleaning with floss or brushes helps clear food particles from spaces a toothbrush cannot easily reach.',
    },
    {
      id: 'tip-checkups',
      category: 'Dental',
      title: 'Schedule routine check-ups before discomfort starts',
      detail:
        'Periodic dental examinations help spot early plaque build-up or enamel wear when care is simplest.',
    },
    {
      id: 'tip-sunscreen',
      category: 'Skin & Sun',
      title: 'Wear broad-spectrum sunscreen daily',
      detail:
        'Consistent morning sun protection and reapplication outdoors support even skin tone and protect sensitive areas.',
    },
    {
      id: 'tip-hydration',
      category: 'Skin & Sun',
      title: 'Keep skin barrier calm and hydrated',
      detail:
        'Choose mild, fragrance-light cleansers and regular moisturiser, especially before or between skin appointments.',
    },
    {
      id: 'tip-aftercare',
      category: 'After Your Visit',
      title: 'Follow your clinic aftercare sheet (Placeholder)',
      detail:
        'Placeholder — confirm specific post-scaling, braces, or laser aftercare instructions directly with the Blossam Dental Care team.',
      isPlaceholder: true,
    },
  ] as CareTipItem[],

  faqs: [
    {
      id: 'faq-booking',
      question: 'How do I book an appointment at Blossam Dental Care?',
      answer:
        'Use the appointment form on this page or message us directly on WhatsApp at +91 95991 13572. Once you submit your preferred date and slot, the clinic confirms your booking via WhatsApp.',
    },
    {
      id: 'faq-fee',
      question: 'What is the consultation fee?',
      answer:
        'Consultation fee: Rs XXX (Placeholder — please confirm current dental and skin consultation fees with the clinic reception when booking).',
      isPlaceholder: true,
    },
    {
      id: 'faq-first-visit',
      question: 'What happens during my first visit?',
      answer:
        'You will be welcomed by our staff, speak with the doctor or skin specialist about your concerns, undergo a clinical examination, and receive a clear explanation of suitable options before any procedure begins.',
    },
    {
      id: 'faq-kids',
      question: 'Are children welcome for dental visits?',
      answer:
        'Yes. Families frequently mention Dr. Garima’s patient, soft-spoken approach with children, helping young patients feel comfortable during their dental check-ups and treatments.',
    },
    {
      id: 'faq-skin-laser',
      question: 'How do skin care, pigmentation, and laser consultations work?',
      answer:
        'Our skin and aesthetics specialist evaluates your skin type, routine, and concerns first, explains each step clearly, and discusses suitable clinical sessions and aftercare. Individual responses vary and are reviewed during consultation.',
    },
    {
      id: 'faq-payments',
      question: 'Which payment methods are accepted?',
      answer:
        'Placeholder — confirm accepted payment methods (UPI, cards, cash, or insurance reimbursement support) directly with the clinic reception.',
      isPlaceholder: true,
    },
    {
      id: 'faq-hygiene',
      question: 'What hygiene and sterilisation steps are followed?',
      answer:
        'Patients highlight the clean and well-managed clinic environment. Placeholder — confirm detailed instrument sterilisation protocols directly with the clinic team.',
      isPlaceholder: true,
    },
    {
      id: 'faq-pain',
      question: 'What should I do if I have sudden or severe tooth pain?',
      answer:
        'For urgent tooth pain, facial swelling, or fever, please call the clinic directly at +91 95991 13572 rather than waiting for an online form reply. Placeholder — confirm emergency/after-hours availability with the clinic.',
      isPlaceholder: true,
    },
    {
      id: 'faq-timings',
      question: 'What are the clinic timings?',
      answer:
        'Google currently lists the clinic as Open 24 hours daily, which may differ from scheduled consultation timings. Placeholder — please confirm exact doctor and aesthetician hours when calling or messaging on WhatsApp.',
      isPlaceholder: true,
    },
    {
      id: 'faq-followup',
      question: 'How are follow-up visits scheduled?',
      answer:
        'After your consultation or session, our staff helps schedule any recommended follow-up visit and remains reachable on WhatsApp for routine care questions.',
    },
  ] as FaqItem[],
};
