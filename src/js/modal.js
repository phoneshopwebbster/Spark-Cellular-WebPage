/**
 * Interactive Quote Modal & Message Form
 * Handles device selection, issue prefilling, honeypot protection,
 * attribution tracking, Google Ads conversion dispatching,
 * and redirect to the Thank You page.
 */

import { getAttribution } from './attribution.js';
import { trackEvent } from './tracking.js';
import { siteConfig } from '../../site.config.js';

export function initQuoteModal() {
  const backdrop = document.querySelector('.fx-modal-backdrop');
  const closeBtn = document.querySelector('.fx-modal__close');
  const modalForm = document.querySelector('.fx-modal form');
  const onPageForm = document.querySelector('#contactMessageForm');
  const deviceInput = document.querySelector('input[name="device"]');
  const issueSelect = document.querySelector('select[name="issue"]');
  const devicePills = document.querySelectorAll('.fx-device-pill');
  const alertBox = document.querySelector('.fx-form__alert');

  let modalOpenedTime = Date.now();

  function openModal(prefillIssue = null, prefillDevice = null) {
    if (!backdrop) return;
    modalOpenedTime = Date.now();
    backdrop.classList.add('is-active');
    document.body.classList.add('fx-float-hidden');
    document.body.style.overflow = 'hidden';

    if (alertBox) alertBox.classList.remove('is-visible');

    if (prefillIssue && issueSelect) {
      issueSelect.value = prefillIssue;
    }

    if (prefillDevice) {
      selectDevice(prefillDevice);
    }

    trackEvent('quote_open', {
      prefill_issue: prefillIssue || 'general',
      prefill_device: prefillDevice || 'unspecified'
    });
  }

  function closeModal() {
    if (!backdrop) return;
    backdrop.classList.remove('is-active');
    document.body.classList.remove('fx-float-hidden');
    document.body.style.overflow = '';
  }

  function selectDevice(deviceName) {
    if (deviceInput) deviceInput.value = deviceName;
    devicePills.forEach(pill => {
      const match = pill.getAttribute('data-device') === deviceName;
      pill.setAttribute('aria-pressed', match ? 'true' : 'false');
      pill.classList.toggle('is-selected', match);
    });
  }

  devicePills.forEach(pill => {
    pill.addEventListener('click', () => {
      selectDevice(pill.getAttribute('data-device'));
    });
  });

  // Hook all trigger buttons with data-fx-open-quote
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-fx-open-quote]');
    if (trigger) {
      e.preventDefault();
      const issue = trigger.getAttribute('data-fx-issue');
      const device = trigger.getAttribute('data-fx-device');
      openModal(issue, device);
    }
  });

  // Close triggers
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop && backdrop.classList.contains('is-active')) {
      closeModal();
    }
  });

  // Handle Form Submission (Works for modal form and on-page form)
  function handleFormSubmit(formEl, isModal = false) {
    const formData = new FormData(formEl);
    const name = formData.get('name')?.toString().trim() || 'Valued Customer';
    const phone = formData.get('phone')?.toString().trim() || '';
    const email = formData.get('email')?.toString().trim() || '';
    const device = formData.get('device')?.toString() || 'Phone / Electronics';
    const issue = formData.get('issue')?.toString() || 'General inquiry';
    const notes = formData.get('notes')?.toString().trim() || '';
    const honeypot = formData.get('hp_website')?.toString().trim();

    // Honeypot check
    if (honeypot) {
      console.warn('Bot detected via honeypot.');
      window.location.href = './thank-you.html';
      return;
    }

    // Phone / contact validation
    const digits = phone ? phone.replace(/\D/g, '') : '';
    if ((!digits || digits.length < 7 || digits.length > 15) && !email.includes('@')) {
      if (alertBox && isModal) {
        alertBox.textContent = 'Please enter a valid phone number (e.g. 346-644-5044) or email address';
        alertBox.classList.add('is-visible');
      } else {
        alert('Please enter a valid phone number (e.g. 346-644-5044) or email address');
      }
      return;
    }

    const submitBtn = formEl.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Opening messaging app…';
    }

    // Build formatted SMS quote message from form fields
    const contactValue = phone || email;
    const messageLines = [
      'Hi Spark Cellular! I would like to get a free quote:',
      '',
      `• Name: ${name}`,
      `• Contact: ${contactValue}`,
      `• Device: ${device}`,
      `• Issue: ${issue}`,
      notes ? `• Notes: ${notes}` : null
    ].filter(line => line !== null).join('\n');

    const smsNumber = siteConfig.contact.sms || '+13466445044';
    const smsUrl = `sms:${smsNumber}?&body=${encodeURIComponent(messageLines)}`;
    const transactionId = `sq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

    // Collect Attribution Metadata
    const attribution = getAttribution();
    const leadPayload = {
      name,
      phone,
      email,
      device,
      issue,
      notes,
      sms_url: smsUrl,
      transaction_id: transactionId,
      page_url: window.location.href,
      submitted_at: new Date().toISOString(),
      attribution
    };

    // Track Lead & Conversion Events synchronously
    trackEvent('generate_lead', {
      form_name: isModal ? 'quote_modal' : 'onpage_contact_form',
      device,
      issue,
      lead_name: name,
      transaction_id: transactionId
    });
    trackEvent('send_message', {
      form_name: isModal ? 'quote_modal' : 'onpage_contact_form',
      device,
      issue,
      transaction_id: transactionId
    });
    trackEvent('sms_quote_submit', {
      device,
      issue,
      transaction_id: transactionId
    });

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        send_to: 'AW-18338068843/nnhQCJGDrsEdEOvyoqhE',
        value: 1.0,
        currency: 'USD',
        transaction_id: transactionId
      });
    }

    // Store in sessionStorage for Thank You page personalization & deduplication
    try {
      window.sessionStorage.setItem('spark_last_lead', JSON.stringify({
        name,
        phone,
        email,
        device,
        issue,
        notes,
        smsUrl,
        transactionId,
        timestamp: Date.now()
      }));
    } catch (err) {
      // Storage unavailable
    }

    // Non-blocking backend lead post if configured
    try {
      const endpoint = siteConfig.tracking.leadEndpoint;
      if (endpoint && endpoint !== '/api/lead') {
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(leadPayload),
          keepalive: true
        }).catch(() => {});
      }
    } catch (err) {
      console.log('Lead endpoint logged:', err);
    }

    // Open messaging app synchronously within user-gesture context
    const smsLink = document.createElement('a');
    smsLink.href = smsUrl;
    smsLink.style.display = 'none';
    document.body.appendChild(smsLink);
    smsLink.click();
    document.body.removeChild(smsLink);

    // Redirect browser tab to Thank You page after OS handles SMS launch
    setTimeout(() => {
      window.location.href = './thank-you.html';
    }, 600);
  }

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleFormSubmit(modalForm, true);
    });
  }

  if (onPageForm) {
    onPageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleFormSubmit(onPageForm, false);
    });
  }
}
