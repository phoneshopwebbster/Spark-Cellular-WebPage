/**
 * Template Hydrator
 * Applies theme colors and business details from `siteConfig`
 * across all HTML pages using `data-bind` attributes.
 */
import { siteConfig } from '../../site.config.js';

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

export function applyThemeFromConfig() {
  const { theme } = siteConfig;
  if (!theme) return;

  const root = document.documentElement.style;
  const cssVars = {
    '--fx-blue': theme.primary,
    '--fx-red': theme.primary,
    '--fx-blue-dark': theme.primaryDark,
    '--fx-red-dark': theme.primaryDark,
    '--fx-blue-hover': theme.primaryHover,
    '--fx-blue-light': theme.primaryLight,
    '--fx-blue-hero': theme.heroBg,
    '--fx-tint': theme.tint,
    '--fx-on-dark-accent': theme.onDarkAccent,
    '--fx-dark': theme.dark
  };

  Object.entries(cssVars).forEach(([key, value]) => {
    if (value) root.setProperty(key, value);
  });
}

export function applyBusinessInfoFromConfig() {
  // Update text content for [data-bind="path.to.value"]
  document.querySelectorAll('[data-bind]').forEach((el) => {
    const key = el.getAttribute('data-bind');
    const val = getNestedValue(siteConfig, key);
    if (val !== undefined) {
      el.textContent = val;
    }
  });

  // Update hrefs for [data-bind-href="tel|maps|reviews|whatsapp"]
  document.querySelectorAll('[data-bind-href]').forEach((el) => {
    const type = el.getAttribute('data-bind-href');
    if (type === 'tel') {
      el.setAttribute('href', `tel:${siteConfig.contact.phoneTel}`);
    } else if (type === 'maps') {
      el.setAttribute('href', siteConfig.contact.googleMapsDirectionsUrl);
    } else if (type === 'reviews') {
      el.setAttribute('href', siteConfig.contact.googleReviewsUrl);
    } else if (type === 'whatsapp') {
      const msg = `Hi ${siteConfig.brand.name}! I would like to get a free quote for my device.`;
      el.setAttribute('href', `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(msg)}`);
    }
  });

  // Update logos / favicons if configured
  if (siteConfig.brand.logo) {
    document.querySelectorAll('[data-bind-logo]').forEach((img) => {
      img.setAttribute('src', siteConfig.brand.logo);
      img.setAttribute('alt', `${siteConfig.brand.name} Logo`);
    });
  }
}
