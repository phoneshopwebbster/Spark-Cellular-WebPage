/**
 * Quote Form -> SMS Chat & Thank You Redirect
 * Formats the user's form inputs into a structured text message,
 * opens the business SMS chat, and redirects to thank-you.html.
 */
import { siteConfig } from '../../site.config.js';

export function initQuoteForm() {
  const form = document.getElementById('contactMessageForm');
  const issueSelect = document.getElementById('contact-issue');
  const nameInput = document.getElementById('contact-name');

  const contactSection = document.getElementById('contact-message');

  // Smooth scroll to #contact-message on any quote button or issue card click
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('a[href="#contact-message"], [data-scroll-to="contact-message"], [data-prefill-issue]');
    if (!trigger) return;

    const issue = trigger.getAttribute('data-prefill-issue');
    if (issue && issueSelect) {
      const match = Array.from(issueSelect.options).find((opt) => opt.value === issue);
      if (match) issueSelect.value = issue;
    }

    if (contactSection) {
      e.preventDefault();
      const header = document.querySelector('.fx-site-header');
      const offset = (header ? header.offsetHeight : 72) + 16;
      const targetTop = contactSection.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: 'smooth'
      });

      if (nameInput) {
        setTimeout(() => nameInput.focus({ preventScroll: true }), 550);
      }
    }
  });

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const name = formData.get('name')?.toString().trim() || '';
    const phone = formData.get('phone')?.toString().trim() || '';
    const device = formData.get('device')?.toString() || 'Phone / Electronics';
    const issue = formData.get('issue')?.toString() || 'General inquiry';
    const notes = formData.get('notes')?.toString().trim() || '';

    // Honeypot anti-spam check
    if (formData.get('hp_website')?.toString().trim()) {
      window.location.href = './thank-you.html';
      return;
    }

    // Validate phone/contact
    const digits = phone.replace(/\D/g, '');
    if ((!digits || digits.length < 7 || digits.length > 15) && !phone.includes('@')) {
      alert(`Please enter a valid phone number (e.g. ${siteConfig.contact.phone}) or email address.`);
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Opening messaging app…';
    }

    // Build formatted SMS quote message from form fields
    const messageLines = [
      `Hi ${siteConfig.brand.name}! I would like to get a free quote:`,
      '',
      `• Name: ${name || 'Customer'}`,
      `• Contact: ${phone}`,
      `• Device: ${device}`,
      `• Issue: ${issue}`,
      notes ? `• Notes: ${notes}` : null
    ]
      .filter((line) => line !== null)
      .join('\n');

    const smsUrl = `sms:${siteConfig.contact.sms}?&body=${encodeURIComponent(messageLines)}`;

    // Save summary for thank-you.html
    try {
      window.sessionStorage.setItem(
        'spark_last_lead',
        JSON.stringify({
          name: name || 'Customer',
          phone,
          device,
          issue,
          notes,
          smsUrl,
          timestamp: Date.now()
        })
      );
    } catch {
      // Storage unavailable
    }

    // Open business SMS chat synchronously within user-gesture context
    const smsLink = document.createElement('a');
    smsLink.href = smsUrl;
    smsLink.style.display = 'none';
    document.body.appendChild(smsLink);
    smsLink.click();
    document.body.removeChild(smsLink);

    // Redirect to Thank You page
    setTimeout(() => {
      window.location.href = './thank-you.html';
    }, 600);
  });
}
