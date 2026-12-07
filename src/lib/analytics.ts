export type AnalyticsEventName =
  | 'cta_click'
  | 'book_open'
  | 'book_submit'
  | 'phone_call_click'
  | 'whatsapp_click'
  | 'guide_preview'
  | 'treatment_expand';

export interface AnalyticsPayload {
  label?: string;
  section?: string;
  serviceLine?: string;
  [key: string]: string | number | boolean | undefined;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  payload: AnalyticsPayload = {}
): void {
  try {
    if (typeof window === 'undefined') return;
    const entry = {
      event: eventName,
      timestamp: new Date().toISOString(),
      ...payload,
    };

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(entry);
    }

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, payload);
    }
  } catch {
    // Analytics must never interrupt user actions
  }
}
