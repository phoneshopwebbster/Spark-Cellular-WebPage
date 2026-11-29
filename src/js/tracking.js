/**
 * Analytics & Google Ads Event Tracking
 * Dispatches conversion events to window.dataLayer for Google Tag Manager & Google Ads.
 */

export function trackEvent(eventName, params = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    timestamp: new Date().getTime(),
    ...params
  });
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
  console.log(`[Tracking] Dispatched event: ${eventName}`, params);
}

export function initTrackingListeners() {
  // Track "Get a quote" scroll CTAs (#contact-message)
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href="#contact-message"], a[data-scroll-to="contact-message"]');
    if (link) {
      trackEvent('quote_cta_click', {
        label: link.textContent.trim(),
        location: link.closest('section, header, aside')?.className || 'page'
      });
    }
  });

  // Track Click-to-Call
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="tel:"]');
    if (link) {
      trackEvent('call_click', {
        href: link.getAttribute('href'),
        label: link.textContent.trim()
      });
    }
  });

  // Track SMS / Quote Clicks + fire Google Ads conversion
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="sms:"]');
    if (link) {
      trackEvent('sms_click', {
        href: link.getAttribute('href'),
        label: link.textContent.trim()
      });
      // Fire Google Ads "Text Message Quote" conversion
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'conversion', {
          send_to: 'AW-18338068843/nnhQCJGDrsEdEOvyoqhE',
          value: 1.0,
          currency: 'USD'
        });
      }
    }
  });
