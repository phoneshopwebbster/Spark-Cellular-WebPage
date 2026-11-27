/**
 * Main Application Entry Point
 * Orchestrates navigation, sticky header offset, attribution,
 * message modal, and direct Call & SMS CTR conversion tracking.
 */

import { initAttribution } from './attribution.js';
import { initTrackingListeners } from './tracking.js';
import { initFaqAccordion } from './faq.js';
import { initQuoteModal } from './modal.js';

function setHeaderHeight() {
  const header = document.querySelector('.fx-site-header');
  if (header) {
    document.documentElement.style.setProperty('--fx-header-h', `${header.offsetHeight}px`);
  }
}

function initMobileMenu() {
  const toggle = document.querySelector('.fx-menu-toggle');
  const drawer = document.getElementById('mobileDrawer');

  if (!toggle || !drawer) return;

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', !isExpanded ? 'true' : 'false');
    drawer.classList.toggle('is-open', !isExpanded);
  });

  // Close drawer when clicking a navigation link
  drawer.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      drawer.classList.remove('is-open');
    });
  });

  // Close when clicking outside header/drawer
  document.addEventListener('click', (e) => {
    if (!drawer.contains(e.target) && !toggle.contains(e.target)) {
      toggle.setAttribute('aria-expanded', 'false');
      drawer.classList.remove('is-open');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setHeaderHeight();
  window.addEventListener('resize', setHeaderHeight, { passive: true });

  initAttribution();
  initTrackingListeners();
  initFaqAccordion();
  initMobileMenu();
  initQuoteModal();

  console.log('Spark Cellular Device Care Landing Page initialized with direct Call, Message & Text CTR actions.');
});
