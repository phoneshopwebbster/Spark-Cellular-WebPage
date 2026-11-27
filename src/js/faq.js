/**
 * Accessible FAQ Accordion
 */

export function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.fx-faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.fx-faq-trigger');
    const body = item.querySelector('.fx-faq-body');

    if (!trigger || !body) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // Close other accordions
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('is-open');
          const otherTrigger = otherItem.querySelector('.fx-faq-trigger');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current accordion
      item.classList.toggle('is-open', !isOpen);
      trigger.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
    });
  });
}
