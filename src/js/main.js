/**
 * Main Application Entry Point
 */
import { applyThemeFromConfig, applyBusinessInfoFromConfig } from './template.js';
import { initFaqAccordion } from './faq.js';
import { initQuoteForm } from './quote-form.js';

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

  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('is-open');
  };

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', !isExpanded ? 'true' : 'false');
    drawer.classList.toggle('is-open', !isExpanded);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (e) => {
    if (!drawer.contains(e.target) && !toggle.contains(e.target)) {
      closeMenu();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyThemeFromConfig();
  applyBusinessInfoFromConfig();
  setHeaderHeight();
  window.addEventListener('resize', setHeaderHeight, { passive: true });

  initFaqAccordion();
  initMobileMenu();
  initQuoteForm();
});
