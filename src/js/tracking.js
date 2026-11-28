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

  // Track SMS Clicks
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="sms:"]');
    if (link) {
      trackEvent('sms_click', {
        href: link.getAttribute('href'),
        label: link.textContent.trim()
      });
    }
  });

  // Track Directions Clicks
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href*="maps.google"], a[href*="google.com/maps"]');
    if (link) {
      trackEvent('directions_click', {
        href: link.getAttribute('href'),
        label: link.textContent.trim()
      });
    }
  });
}
