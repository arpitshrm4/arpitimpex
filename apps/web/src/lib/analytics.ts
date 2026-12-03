declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackConversion(
  eventName: 'quote_request_click' | 'whatsapp_click' | 'email_click' | 'phone_click' | 'enquiry_submit',
  params?: Record<string, string | number | undefined>
) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });
}
