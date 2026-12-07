import { SITE, type ServiceLineId } from '../data/site';

export type GuideRegionId =
  | 'teeth'
  | 'gums'
  | 'kids'
  | 'braces'
  | 'skin'
  | 'hair';

export type DurationChoice = 'just-started' | 'few-weeks' | 'ongoing-checkup';
export type VisitTimePreference = 'morning' | 'afternoon' | 'evening' | 'flexible';

export interface GuideRequest {
  region: GuideRegionId;
  duration: DurationChoice;
  visitTime: VisitTimePreference;
}

export interface GuidePreview {
  regionLabel: string;
  serviceLine: ServiceLineId;
  consultationType: string;
  visibleTip: string;
  whatDoctorMayExamine: string;
  lockedWhatToPrepare: string[];
  lockedCareUntilVisit: string[];
  urgentWarning?: string;
  source: 'local' | 'gemini';
}

export const GUIDE_REGIONS: {
  id: GuideRegionId;
  label: string;
  shortDesc: string;
  serviceLine: ServiceLineId;
}[] = [
  {
    id: 'teeth',
    label: 'Teeth',
    shortDesc: 'Sensitivity, check-ups, or toothache',
    serviceLine: 'dental',
  },
  {
    id: 'gums',
    label: 'Gums',
    shortDesc: 'Cleaning, tartar, or gum tenderness',
    serviceLine: 'dental',
  },
  {
    id: 'kids',
    label: 'Kids',
    shortDesc: 'Child’s check-up or milk teeth care',
    serviceLine: 'kids',
  },
  {
    id: 'braces',
    label: 'Braces / Alignment',
    shortDesc: 'Spacing, crowding, or bite review',
    serviceLine: 'dental',
  },
  {
    id: 'skin',
    label: 'Skin',
    shortDesc: 'Pigmentation, facials, or laser care',
    serviceLine: 'skin-hair',
  },
  {
    id: 'hair',
    label: 'Hair',
    shortDesc: 'Scalp, hair fall, or hair reduction',
    serviceLine: 'skin-hair',
  },
];

const LOCAL_MAP: Record<GuideRegionId, Omit<GuidePreview, 'urgentWarning' | 'source'>> = {
  teeth: {
    regionLabel: 'Teeth',
    serviceLine: 'dental',
    consultationType: 'General Dental Consultation',
    visibleTip:
      'Note which side or temperature (hot, cold, or biting) triggers any sensation so you can share it clearly at check-in.',
    whatDoctorMayExamine:
      'Visual check of enamel surfaces, existing fillings, bite contact, and whether an X-ray is helpful.',
    lockedWhatToPrepare: [
      'Bring any previous dental X-rays or prescriptions from the past year.',
      'List any medicines or known allergies before your clinical check.',
      'Jot down when sensitivity or discomfort first started.',
    ],
    lockedCareUntilVisit: [
      'Use lukewarm water if cold drinks feel sensitive.',
      'Keep brushing gently with a soft toothbrush around the area.',
      'Avoid chewing very hard foods on a tender tooth until examined.',
    ],
  },
  gums: {
    regionLabel: 'Gums',
    serviceLine: 'dental',
    consultationType: 'Gum & Oral Hygiene Consultation',
    visibleTip:
      'Gentle brushing with a soft-bristle brush along the gumline is preferable to skipping brushing before your visit.',
    whatDoctorMayExamine:
      'Gum tissue tone, plaque or tartar build-up, and suitability for routine scaling and polishing.',
    lockedWhatToPrepare: [
      'Note whether bleeding or tenderness happens while brushing or flossing.',
      'Share details of your toothbrush type and daily oral routine.',
      'Mention any blood-thinning or regular medications.',
    ],
    lockedCareUntilVisit: [
      'Rinse gently with plain or mildly warm water after meals.',
      'Avoid sharp toothpicks that may irritate delicate gum edges.',
      'Stay hydrated and keep your normal soft brushing routine.',
    ],
  },
  kids: {
    regionLabel: 'Kids Dentistry',
    serviceLine: 'kids',
    consultationType: 'Children’s Dental Check-Up',
    visibleTip:
      'Describe the visit calmly to your child as a friendly "tooth counting" check rather than using scary words.',
    whatDoctorMayExamine:
      'Gentle look at erupting milk or permanent teeth, brushing habits, and preventive guidance tailored for children.',
    lockedWhatToPrepare: [
      'Bring your child’s comfort toy or favourite story if this is their first visit.',
      'Pick a time of day when your child is usually well-rested and fed.',
      'Note any thumb-sucking, mouth-breathing, or sweet-snack habits to discuss.',
    ],
    lockedCareUntilVisit: [
      'Help with gentle twice-daily brushing using an age-appropriate amount of paste.',
      'Offer water after sticky snacks before your appointment.',
      'Keep the tone light and reassuring on the morning of the visit.',
    ],
  },
  braces: {
    regionLabel: 'Braces & Alignment',
    serviceLine: 'dental',
    consultationType: 'Orthodontic & Alignment Consultation',
    visibleTip:
      'Think about your main priority—spacing, crowding, or bite comfort—so Dr. Garima can walk you through relevant options.',
    whatDoctorMayExamine:
      'Jaw alignment, spacing, gum readiness, and general suitability for orthodontic planning.',
    lockedWhatToPrepare: [
      'Bring any old dental models, aligners, or panoramic X-rays if available.',
      'Note any clicking or discomfort while chewing.',
      'Consider your schedule for regular monthly follow-up visits.',
    ],
    lockedCareUntilVisit: [
      'Continue regular brushing and flossing around overlapping teeth.',
      'Stay mindful of hard or sticky foods if a wire or bracket feels loose.',
      'Write down questions about visit frequency and daily care.',
    ],
  },
  skin: {
    regionLabel: 'Skin Care',
    serviceLine: 'skin-hair',
    consultationType: 'Skin & Aesthetics Consultation',
    visibleTip:
      'Take quick phone photos of your current cleansers, sunscreens, or creams so your aesthetician can review ingredients accurately.',
    whatDoctorMayExamine:
      'Skin type, sensitivity, pigmentation patterns, and current home-care routine before recommending gentle clinic steps.',
    lockedWhatToPrepare: [
      'Arrive with a clean face or minimal makeup if possible.',
      'List any active creams (retinoids, acids) used in the past 2 weeks.',
      'Note recent sun exposure or upcoming family events.',
    ],
    lockedCareUntilVisit: [
      'Stick to a gentle cleanser, plain moisturiser, and daily sunscreen.',
      'Avoid trying harsh new scrubs or peels right before your visit.',
      'Keep skin protected from midday sun with shade or a hat.',
    ],
  },
  hair: {
    regionLabel: 'Hair & Laser Care',
    serviceLine: 'skin-hair',
    consultationType: 'Hair & Laser Hair Reduction Consultation',
    visibleTip:
      'Share whether your visit is for scalp/hair thinning care or unwanted hair reduction so the right room and time are reserved.',
    whatDoctorMayExamine:
      'Scalp condition or skin/hair characteristics, medical history, and whether a patch test or routine adjustment is appropriate.',
    lockedWhatToPrepare: [
      'Note how long hair changes have been noticeable or which areas you wish to discuss.',
      'Bring recent blood-work or thyroid/vitamin reports if discussing hair fall.',
      'Avoid waxing or plucking right before a laser hair reduction consultation.',
    ],
    lockedCareUntilVisit: [
      'Use a mild shampoo and avoid tight hairstyles that pull on the scalp.',
      'Protect treated or sensitive areas from direct harsh sun.',
      'Stay well hydrated and maintain balanced regular meals.',
    ],
  },
};

export function generateLocalGuidePreview(req: GuideRequest): GuidePreview {
  const base = LOCAL_MAP[req.region];
  let durationContext = '';
  if (req.duration === 'just-started') {
    durationContext =
      'Since this began recently, sharing any recent changes in food, products, or sensitivity helps narrow down the assessment.';
  } else if (req.duration === 'few-weeks') {
    durationContext =
      'Because you have noticed this over a few weeks, an unhurried clinical check can help clarify suitable next steps.';
  } else {
    durationContext =
      'Regular preventive check-ups are ideal for reviewing ongoing care and keeping small concerns manageable.';
  }

  const urgentWarning =
    req.region === 'teeth' || req.region === 'gums'
      ? SITE.compliance.urgentPainNotice
      : undefined;

  return {
    ...base,
    visibleTip: `${base.visibleTip} ${durationContext}`.trim(),
    urgentWarning,
    source: 'local',
  };
}

/**
 * Attempts optional Gemini enhancement via server-side /api/guide endpoint
 * with a strict timeout and SILENT fallback to the deterministic local generator
 * on any failure, timeout, or missing key.
 */
export async function getGuidePreview(req: GuideRequest): Promise<GuidePreview> {
  const localResult = generateLocalGuidePreview(req);

  if (!SITE.integrations.enableGeminiGuideEnhancement) {
    return localResult;
  }

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 2200);

    const res = await fetch('/api/guide', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req),
      signal: controller.signal,
    });

    window.clearTimeout(timer);

    if (!res.ok) {
      return localResult;
    }

    const data = (await res.json()) as Partial<GuidePreview> & {
      enhanced?: boolean;
    };

    if (
      data &&
      data.enhanced &&
      typeof data.consultationType === 'string' &&
      typeof data.visibleTip === 'string' &&
      typeof data.whatDoctorMayExamine === 'string'
    ) {
      return {
        ...localResult,
        consultationType: data.consultationType,
        visibleTip: data.visibleTip,
        whatDoctorMayExamine: data.whatDoctorMayExamine,
        lockedWhatToPrepare:
          Array.isArray(data.lockedWhatToPrepare) &&
          data.lockedWhatToPrepare.length > 0
            ? data.lockedWhatToPrepare.slice(0, 3)
            : localResult.lockedWhatToPrepare,
        lockedCareUntilVisit:
          Array.isArray(data.lockedCareUntilVisit) &&
          data.lockedCareUntilVisit.length > 0
            ? data.lockedCareUntilVisit.slice(0, 3)
            : localResult.lockedCareUntilVisit,
        source: 'gemini',
      };
    }

    return localResult;
  } catch {
    return localResult;
  }
}
