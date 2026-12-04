/* ==========================================================================
   BYENS DESIGNS — MAIN APPLICATION ENTRYPOINT
   Hydrates dynamic sections, sticky header, mobile nav drawer, FAQ accordion,
   and GPU scroll-reveal observer.
   ========================================================================== */

import { SITE_CONFIG, SERVICES, TESTIMONIALS, FAQS } from './data.js';
import { initLookbook, attachBackdropDismissFallback } from './lookbook.js';
import { initBooking } from './booking.js';

function hydrateBrandConfig() {
  const rawWa = String(SITE_CONFIG.whatsappNumber || '').trim();
  const targetWa = /x/i.test(rawWa)
    ? rawWa.replace(/[^0-9xX]/g, '')
    : rawWa.replace(/\D/g, '');
  const waGeneral = `https://wa.me/${targetWa || '234XXXXXXXXXX'}?text=${encodeURIComponent(
    `Hello ${SITE_CONFIG.brandName}, I would like to inquire about a fitting / tailoring commission.`
  )}`;

  const floatingWa = document.getElementById('floating-whatsapp');
  if (floatingWa) floatingWa.href = waGeneral;

  const footerWa = document.getElementById('footer-whatsapp-link');
  if (footerWa) {
    footerWa.href = waGeneral;
    footerWa.target = '_blank';
    footerWa.rel = 'noopener noreferrer';
  }

  for (const el of document.querySelectorAll('[data-brand-address]')) {
    el.textContent = SITE_CONFIG.studioAddress;
  }
  for (const el of document.querySelectorAll('[data-brand-city]')) {
    el.textContent = SITE_CONFIG.cityLocation;
  }
  for (const el of document.querySelectorAll('[data-brand-location]')) {
    el.textContent = `${SITE_CONFIG.studioAddress}, ${SITE_CONFIG.cityLocation}`;
  }
  for (const el of document.querySelectorAll('[data-brand-phone]')) {
    el.textContent = SITE_CONFIG.whatsappDisplay;
  }
  for (const el of document.querySelectorAll('[data-brand-email]')) {
    el.textContent = SITE_CONFIG.email;
    el.href = `mailto:${SITE_CONFIG.email}`;
  }
  for (const el of document.querySelectorAll('[data-brand-ig]')) {
    el.textContent = SITE_CONFIG.instagramHandle;
    el.href = SITE_CONFIG.instagramUrl;
  }

  const yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function renderServices() {
  const container = document.getElementById('services-matrix');
  if (!container) return;

  const fragment = document.createDocumentFragment();

  for (const service of SERVICES) {
    const card = document.createElement('article');
    card.className = service.featured ? 'service-card service-card--featured reveal' : 'service-card reveal';

    const top = document.createElement('div');
    const index = document.createElement('span');
    index.className = 'service-card__index';
    index.textContent = `TIER ${service.code}`;

    const title = document.createElement('h3');
    title.className = 'service-card__title';
    title.textContent = service.title;

    const desc = document.createElement('p');
    desc.className = 'service-card__desc';
    desc.textContent = service.description;

    top.append(index, title, desc);

    const bottom = document.createElement('div');
    const meta = document.createElement('div');
    meta.className = 'service-card__meta';

    const priceWrap = document.createElement('div');
    const priceLabel = document.createElement('span');
    priceLabel.textContent = 'Commission Range';
    const priceVal = document.createElement('strong');
    priceVal.textContent = service.startingPrice;
    const negNote = document.createElement('span');
    negNote.textContent = service.negotiableRange;
    priceWrap.append(priceLabel, priceVal, negNote);

    const timeWrap = document.createElement('div');
    const timeLabel = document.createElement('span');
    timeLabel.textContent = 'Turnaround';
    const timeVal = document.createElement('strong');
    timeVal.textContent = service.turnaround;
    timeWrap.append(timeLabel, timeVal);

    const cta = document.createElement('button');
    cta.type = 'button';
    cta.className = 'btn btn-secondary btn--sm';
    cta.textContent = 'Select Tier';
    cta.addEventListener('click', () => {
      document.dispatchEvent(new CustomEvent('byens:request-style', {
        detail: {
          serviceCategory: service.serviceKey,
          styleReference: ''
        }
      }));
    });

    meta.append(priceWrap, timeWrap);
    bottom.append(meta);

    const actionWrap = document.createElement('div');
    actionWrap.className = 'service-card__action';
    actionWrap.appendChild(cta);

    card.append(top, bottom, actionWrap);
    fragment.appendChild(card);
  }

  container.replaceChildren(fragment);
}

function renderTestimonials() {
  const container = document.getElementById('testimonials-grid');
  if (!container) return;

  const fragment = document.createDocumentFragment();

  for (const item of TESTIMONIALS) {
    const card = document.createElement('article');
    card.className = 'testimonial-card reveal';

    const top = document.createElement('div');
    const tag = document.createElement('span');
    tag.className = 'testimonial-card__tag';
    tag.textContent = item.tag;

    const quote = document.createElement('blockquote');
    quote.className = 'testimonial-card__quote';
    const p = document.createElement('p');
    p.textContent = `“${item.quote}”`;
    quote.appendChild(p);

    top.append(tag, quote);

    const author = document.createElement('footer');
    author.className = 'testimonial-card__author';
    const strong = document.createElement('strong');
    strong.textContent = item.author;
    const meta = document.createElement('span');
    meta.textContent = item.meta;
    author.append(strong, meta);

    card.append(top, author);
    fragment.appendChild(card);
  }

  container.replaceChildren(fragment);
}

function initFaqAccordion() {
  const container = document.getElementById('faq-list');
  if (!container) return;

  const fragment = document.createDocumentFragment();

  FAQS.forEach((faq, idx) => {
    const item = document.createElement('div');
    item.className = 'faq-item';

    const heading = document.createElement('h3');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'faq-trigger';
    button.setAttribute('aria-expanded', 'false');
    const panelId = `faq-panel-${idx + 1}`;
    button.setAttribute('aria-controls', panelId);

    const label = document.createElement('span');
    label.textContent = faq.question;

    const svgNS = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(svgNS, 'svg');
    icon.setAttribute('class', 'faq-trigger__icon');
    icon.setAttribute('width', '18');
    icon.setAttribute('height', '18');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('fill', 'none');
    icon.setAttribute('stroke', 'currentColor');
    icon.setAttribute('stroke-width', '1.5');
    icon.setAttribute('stroke-linecap', 'round');
    icon.setAttribute('stroke-linejoin', 'round');
    icon.setAttribute('aria-hidden', 'true');
    const vLine = document.createElementNS(svgNS, 'line');
    vLine.setAttribute('x1', '12');
    vLine.setAttribute('y1', '5');
    vLine.setAttribute('x2', '12');
    vLine.setAttribute('y2', '19');
    const hLine = document.createElementNS(svgNS, 'line');
    hLine.setAttribute('x1', '5');
    hLine.setAttribute('y1', '12');
    hLine.setAttribute('x2', '19');
    hLine.setAttribute('y2', '12');
    icon.append(vLine, hLine);

    button.append(label, icon);
    heading.appendChild(button);

    const panel = document.createElement('div');
    panel.id = panelId;
    panel.className = 'faq-panel';
    panel.setAttribute('hidden', 'until-found');

    const answer = document.createElement('p');
    answer.textContent = faq.answer;
    panel.appendChild(answer);

    button.addEventListener('click', () => {
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!isExpanded));
      if (isExpanded) {
        panel.setAttribute('hidden', 'until-found');
      } else {
        panel.removeAttribute('hidden');
      }
    });

    // Keep aria-expanded synced if browser Find-in-Page reveals a hidden="until-found" panel
    panel.addEventListener('beforematch', () => {
      button.setAttribute('aria-expanded', 'true');
    });

    item.append(heading, panel);
    fragment.appendChild(item);
  });

  container.replaceChildren(fragment);
}

function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const update = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initMobileDrawer() {
  const toggleBtn = document.getElementById('nav-toggle');
  const closeBtn = document.getElementById('mobile-drawer-close');
  const drawer = document.getElementById('mobile-drawer');

  if (!toggleBtn || !closeBtn || !drawer) return;

  attachBackdropDismissFallback(drawer);

  toggleBtn.addEventListener('click', () => {
    drawer.showModal();
    toggleBtn.setAttribute('aria-expanded', 'true');
    closeBtn.focus();
  });

  closeBtn.addEventListener('click', () => {
    toggleBtn.setAttribute('aria-expanded', 'false');
    drawer.close();
  });

  drawer.addEventListener('close', () => {
    toggleBtn.setAttribute('aria-expanded', 'false');
    drawer.returnValue = '';
  });

  for (const link of drawer.querySelectorAll('a[href^="#"]')) {
    link.addEventListener('click', () => {
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.close();
    });
  }
}

function initScrollReveals() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    for (const el of targets) el.classList.add('is-visible');
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
  );

  for (const el of targets) {
    observer.observe(el);
  }
}

function initRouteMapping() {
  const CATEGORY_ALIASES = {
    all: 'all',
    traditional: 'Traditional / Bespoke',
    'traditional-bespoke': 'Traditional / Bespoke',
    bespoke: 'Traditional / Bespoke',
    corporate: 'Corporate',
    bridal: 'Bridal',
    'ready-to-wear': 'Ready-to-Wear',
    rtw: 'Ready-to-Wear'
  };

  const applyHashRoute = () => {
    const rawHash = window.location.hash || '';
    if (!rawHash && !window.location.search) return;

    const [baseHashPart, queryPart] = rawHash.split('?');
    const [sectionRaw, subRoute] = baseHashPart.replace(/^#/, '').split('/');
    const params = new URLSearchParams(queryPart || window.location.search);

    if (sectionRaw === 'lookbook') {
      const requestedCategory = params.get('category') || (subRoute ? CATEGORY_ALIASES[subRoute.toLowerCase()] : '');
      const styleId = params.get('style');
      if (requestedCategory || styleId) {
        document.dispatchEvent(new CustomEvent('byens:filter-lookbook', {
          detail: {
            category: CATEGORY_ALIASES[String(requestedCategory || '').toLowerCase()] || requestedCategory,
            styleId
          }
        }));
      }
    }

    if (sectionRaw === 'booking') {
      const mode = params.get('mode') || subRoute;
      if (mode === 'remote' || mode === 'studio') {
        document.dispatchEvent(new CustomEvent('byens:booking-mode', { detail: { mode } }));
      }
      const serviceCategory = params.get('service');
      const styleReference = params.get('style');
      if (serviceCategory || styleReference) {
        document.dispatchEvent(new CustomEvent('byens:request-style', {
          detail: { serviceCategory: serviceCategory || '', styleReference: styleReference || '' }
        }));
      }
    }

    const targetSection = document.getElementById(sectionRaw);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Highlight active primary navigation link based on scroll position
  const navLinks = Array.from(document.querySelectorAll('.primary-nav__link[href^="#"]'));
  const observedSections = navLinks
    .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const activeId = `#${entry.target.id}`;
          for (const link of navLinks) {
            const match = link.getAttribute('href') === activeId;
            link.classList.toggle('is-active', match);
            if (match) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    for (const sec of observedSections) navObserver.observe(sec);
  }

  window.addEventListener('hashchange', applyHashRoute);
  if (window.location.hash || window.location.search) {
    applyHashRoute();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateBrandConfig();
  renderServices();
  renderTestimonials();
  initFaqAccordion();
  initLookbook();
  initBooking();
  initStickyHeader();
  initMobileDrawer();
  initScrollReveals();
  initRouteMapping();
});
