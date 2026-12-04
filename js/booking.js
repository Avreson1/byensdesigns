/* ==========================================================================
   BYENS DESIGNS — DUAL-MODE BOOKING & MEASUREMENT HUB
   Handles tab switching, cm/in unit conversion, accessible validation,
   style deep-linking, and WhatsApp payload generation.
   ========================================================================== */

import { SITE_CONFIG } from './data.js';

function getWhatsAppBaseUrl() {
  const raw = String(SITE_CONFIG.whatsappNumber || '').trim();
  const isPlaceholder = /x/i.test(raw);
  const target = isPlaceholder ? raw.replace(/[^0-9xX]/g, '') : raw.replace(/\D/g, '');
  return `https://wa.me/${target || '234XXXXXXXXXX'}`;
}

function setFieldError(input, message) {
  const errId = `${input.id}-err`;
  const errEl = document.getElementById(errId);
  if (message) {
    input.setAttribute('aria-invalid', 'true');
    if (errEl) errEl.textContent = message;
  } else {
    input.removeAttribute('aria-invalid');
    if (errEl) errEl.textContent = '';
  }
}

function validateForm(form) {
  let firstInvalid = null;
  const controls = form.querySelectorAll('input, select, textarea');

  for (const control of controls) {
    let error = '';
    const value = control.value.trim();

    if (control.hasAttribute('required') && !value) {
      error = 'This field is required.';
    } else if (value && control.type === 'email') {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!emailOk) error = 'Enter a valid email address.';
    } else if (value && control.type === 'tel') {
      const digitsCount = value.replace(/\D/g, '').length;
      if (digitsCount < 7) error = 'Enter a valid phone or WhatsApp number.';
    } else if (value && control.type === 'number') {
      const num = Number(value);
      const min = control.min ? Number(control.min) : 0;
      const max = control.max ? Number(control.max) : Infinity;
      if (Number.isNaN(num) || num < min || num > max) {
        error = `Enter a value between ${min} and ${max}.`;
      }
    }

    setFieldError(control, error);
    if (error && !firstInvalid) {
      firstInvalid = control;
    }
  }

  if (firstInvalid) {
    firstInvalid.focus();
    return false;
  }
  return true;
}

function buildStudioMessage(form) {
  const data = new FormData(form);
  const lines = [
    `*BYENS DESIGNS — STUDIO FITTING REQUEST*`,
    `--------------------------------`,
    `Client Name: ${data.get('fullName')}`,
    `Phone / WhatsApp: ${data.get('phone')}`,
    `Email: ${data.get('email')}`,
    `Service Category: ${data.get('serviceCategory')}`,
    `Style Reference: ${data.get('styleReference') || 'Custom / Consultation'}`,
    `Fabric Status: ${data.get('fabricStatus')}`,
    `Preferred Fitting Date: ${data.get('preferredDate')}`,
    `Preferred Time Slot: ${data.get('preferredSlot')}`,
    `Event Deadline: ${data.get('eventDeadline') || 'Not specified'}`,
    `Design Notes: ${data.get('notes') || 'None'}`
  ];
  return lines.join('\n');
}

function buildRemoteMessage(form, unit) {
  const data = new FormData(form);
  const unitLabel = unit === 'cm' ? 'cm' : 'in';

  const measureFields = [
    ['Bust', 'bust'],
    ['Underbust', 'underbust'],
    ['Natural Waist', 'naturalWaist'],
    ['High Hip', 'highHip'],
    ['Full Hip', 'fullHip'],
    ['Shoulder Width', 'shoulderWidth'],
    ['Armhole / Bicep', 'armholeBicep'],
    ['Sleeve Length', 'sleeveLength'],
    ['Half-Length (Shoulder-to-Waist)', 'halfLength'],
    ['Garment Length (Waist-to-Floor)', 'garmentLength'],
    ['Height', 'height']
  ];

  const measurementLines = measureFields.map(([label, key]) => {
    const val = String(data.get(key) || '').trim();
    return val ? `- ${label}: ${val} ${unitLabel}` : `- ${label}: Not provided`;
  });

  const lines = [
    `*BYENS DESIGNS — REMOTE / DIASPORA ORDER DOSSIER*`,
    `--------------------------------`,
    `Client Name: ${data.get('fullName')}`,
    `Phone / WhatsApp: ${data.get('phone')}`,
    `Email: ${data.get('email')}`,
    `Delivery Location: ${data.get('deliveryLocation')}`,
    `Service Category: ${data.get('serviceCategory')}`,
    `Style Reference: ${data.get('styleReference') || 'Custom / Consultation'}`,
    ``,
    `*MEASUREMENTS (${unitLabel.toUpperCase()})*`,
    ...measurementLines,
    ``,
    `Additional Notes: ${data.get('notes') || 'None'}`
  ];
  return lines.join('\n');
}

export function initBooking() {
  const tabStudio = document.getElementById('tab-studio');
  const tabRemote = document.getElementById('tab-remote');
  const panelStudio = document.getElementById('panel-studio');
  const panelRemote = document.getElementById('panel-remote');

  const studioForm = document.getElementById('studio-booking-form');
  const remoteForm = document.getElementById('remote-booking-form');
  const measurementContainer = document.getElementById('measurement-fields');
  const unitButtons = document.querySelectorAll('.unit-toggle__btn');

  const summaryBox = document.getElementById('booking-summary');
  const summaryText = document.getElementById('booking-summary-text');
  const whatsappLink = document.getElementById('whatsapp-submit-link');
  const copyBtn = document.getElementById('copy-summary-btn');
  const copyFeedback = document.getElementById('copy-feedback');

  if (!tabStudio || !tabRemote || !studioForm || !remoteForm) return;

  let activeUnit = 'in';

  // Set today's minimum date for studio fitting date input
  const todayISO = new Date().toISOString().split('T')[0];
  const dateInput = document.getElementById('studio-date');
  const deadlineInput = document.getElementById('studio-deadline');
  if (dateInput) dateInput.min = todayISO;
  if (deadlineInput) deadlineInput.min = todayISO;

  const tabs = [tabStudio, tabRemote];
  const panels = [panelStudio, panelRemote];

  const activateTab = (index, focusTab = false) => {
    tabs.forEach((tab, idx) => {
      const selected = idx === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[idx].hidden = !selected;
    });
    if (focusTab) tabs[index].focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(index));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const nextIndex = index === 0 ? 1 : 0;
        activateTab(nextIndex, true);
      } else if (event.key === 'Home') {
        event.preventDefault();
        activateTab(0, true);
      } else if (event.key === 'End') {
        event.preventDefault();
        activateTab(1, true);
      }
    });
  });

  document.addEventListener('byens:booking-mode', (event) => {
    const mode = event.detail?.mode;
    if (mode === 'remote') activateTab(1);
    else if (mode === 'studio') activateTab(0);
  });

  // cm / in unit conversion & dynamic placeholder/label updates
  const setUnit = (nextUnit) => {
    if (nextUnit === activeUnit) return;
    const factor = nextUnit === 'cm' ? 2.54 : 1 / 2.54;

    for (const labelUnit of document.querySelectorAll('.unit-label')) {
      labelUnit.textContent = nextUnit;
    }

    if (measurementContainer) {
      for (const input of measurementContainer.querySelectorAll('input[type="number"]')) {
        const sample = input.dataset[nextUnit];
        if (sample) {
          input.placeholder = `e.g., ${sample}`;
        }
        const currentVal = input.value.trim();
        if (currentVal !== '' && !Number.isNaN(Number(currentVal))) {
          const converted = Math.round(Number(currentVal) * factor * 10) / 10;
          input.value = String(converted);
        }
      }
    }

    for (const btn of unitButtons) {
      btn.setAttribute('aria-pressed', String(btn.dataset.unit === nextUnit));
    }
    activeUnit = nextUnit;
  };

  for (const btn of unitButtons) {
    btn.addEventListener('click', () => {
      const nextUnit = btn.dataset.unit;
      if (nextUnit) setUnit(nextUnit);
    });
  }

  // Clear inline errors on input/change
  for (const form of [studioForm, remoteForm]) {
    form.addEventListener('input', (event) => {
      const target = event.target;
      if (target.matches('input, select, textarea') && target.hasAttribute('aria-invalid')) {
        setFieldError(target, '');
      }
    });
    form.addEventListener('change', (event) => {
      const target = event.target;
      if (target.matches('select, input[type="date"]') && target.hasAttribute('aria-invalid')) {
        setFieldError(target, '');
      }
    });
  }

  const showSummary = (message) => {
    summaryText.textContent = message;
    whatsappLink.href = `${getWhatsAppBaseUrl()}?text=${encodeURIComponent(message)}`;
    copyFeedback.textContent = '';
    summaryBox.hidden = false;
    summaryBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  studioForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateForm(studioForm)) return;
    showSummary(buildStudioMessage(studioForm));
  });

  remoteForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateForm(remoteForm)) return;
    showSummary(buildRemoteMessage(remoteForm, activeUnit));
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = summaryText.textContent;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        copyFeedback.textContent = 'Copied to clipboard. You can paste directly into WhatsApp or email.';
      } catch {
        copyFeedback.textContent = 'Select the summary text above and press Ctrl+C / Cmd+C to copy.';
      }
    });
  }

  // Pre-fill from Lookbook ("Request This Style") or Services Matrix
  const prefillBooking = ({ serviceCategory = '', styleReference = '' }) => {
    const studioService = document.getElementById('studio-service');
    const remoteService = document.getElementById('remote-service');
    const studioStyle = document.getElementById('studio-style');
    const remoteStyle = document.getElementById('remote-style');

    if (serviceCategory) {
      if (studioService) {
        studioService.value = serviceCategory;
        setFieldError(studioService, '');
      }
      if (remoteService) {
        remoteService.value = serviceCategory;
        setFieldError(remoteService, '');
      }
    }

    if (styleReference) {
      if (studioStyle) studioStyle.value = styleReference;
      if (remoteStyle) remoteStyle.value = styleReference;
    }

    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  document.addEventListener('byens:request-style', (event) => {
    prefillBooking(event.detail || {});
  });
}
