/* ==========================================================================
   BYENS DESIGNS — LOOKBOOK RENDERER, FILTERING & LIGHTBOX
   ========================================================================== */

import { LOOKBOOK_ITEMS, SITE_CONFIG } from './data.js';

/**
 * Create a lightweight editorial placeholder frame or live <img> element.
 * Ensures zero network bloat / 404 console errors until real .webp files are enabled.
 */
export function buildEditorialFrame(item, { eager = false } = {}) {
  const frame = document.createElement('div');
  frame.className = 'editorial-frame';

  const shouldRenderLive = Boolean(SITE_CONFIG.useLiveLookbookImages || item.ready);

  if (shouldRenderLive) {
    const img = document.createElement('img');
    img.src = item.image;
    img.alt = item.alt;
    img.width = item.width;
    img.height = item.height;
    img.decoding = 'async';
    if (!eager) {
      img.loading = 'lazy';
    }
    img.addEventListener('error', () => {
      frame.replaceChildren(createPlaceholderNode(item));
    }, { once: true });
    frame.appendChild(img);
    return frame;
  }

  frame.appendChild(createPlaceholderNode(item));
  return frame;
}

function createPlaceholderNode(item) {
  const wrapper = document.createElement('div');
  wrapper.className = 'editorial-placeholder';
  wrapper.setAttribute('role', 'img');
  wrapper.setAttribute('aria-label', `${item.title} image slot (${item.image}, ${item.dimensions})`);

  const top = document.createElement('div');
  top.className = 'editorial-placeholder__top';

  const idSpan = document.createElement('span');
  idSpan.textContent = item.id;
  const catSpan = document.createElement('span');
  catSpan.textContent = item.category;
  top.append(idSpan, catSpan);

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('class', 'editorial-placeholder__silhouette');
  svg.setAttribute('viewBox', '0 0 120 180');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');

  const path1 = document.createElementNS(svgNS, 'path');
  path1.setAttribute(
    'd',
    'M60 18C52 18 46 24 46 32C46 39 51 45 58 46L42 62L36 104L45 106L49 74L46 162H74L71 74L75 106L84 104L78 62L62 46C69 45 74 39 74 32C74 24 68 18 60 18Z'
  );
  path1.setAttribute('stroke', 'currentColor');
  path1.setAttribute('stroke-width', '1.5');

  const path2 = document.createElementNS(svgNS, 'path');
  path2.setAttribute('d', 'M24 14H96M24 166H96');
  path2.setAttribute('stroke', 'currentColor');
  path2.setAttribute('stroke-width', '1');
  path2.setAttribute('stroke-dasharray', '3 3');

  svg.append(path1, path2);

  const meta = document.createElement('div');
  meta.className = 'editorial-placeholder__meta';

  const pathEl = document.createElement('span');
  pathEl.className = 'editorial-placeholder__path';
  pathEl.textContent = item.image;

  const dimsEl = document.createElement('span');
  dimsEl.className = 'editorial-placeholder__dims';
  dimsEl.textContent = `Drop .webp here • ${item.dimensions}`;

  meta.append(pathEl, dimsEl);
  wrapper.append(top, svg, meta);

  return wrapper;
}

function createLookbookCard(item, onOpen) {
  const article = document.createElement('article');
  article.className = 'lookbook-card';

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'lookbook-card__trigger';
  trigger.setAttribute('aria-label', `Inspect ${item.title} (${item.category})`);
  trigger.addEventListener('click', () => onOpen(item));

  const media = document.createElement('div');
  media.className = 'lookbook-card__media';

  const badge = document.createElement('span');
  badge.className = 'lookbook-card__badge';
  badge.textContent = item.category;

  media.append(badge, buildEditorialFrame(item));

  const body = document.createElement('div');
  body.className = 'lookbook-card__body';

  const top = document.createElement('div');
  top.className = 'lookbook-card__top';

  const idLabel = document.createElement('span');
  idLabel.className = 'lookbook-card__id';
  idLabel.textContent = item.id;

  const inspectHint = document.createElement('span');
  inspectHint.className = 'lookbook-card__id';
  inspectHint.textContent = 'View Details +';

  top.append(idLabel, inspectHint);

  const title = document.createElement('h3');
  title.className = 'lookbook-card__title';
  title.textContent = item.title;

  const meta = document.createElement('div');
  meta.className = 'lookbook-card__meta';

  const price = document.createElement('span');
  price.className = 'lookbook-card__price';
  price.textContent = `${item.startingPrice} • ${item.negotiableRange}`;

  const turnaround = document.createElement('span');
  turnaround.textContent = item.turnaround;

  meta.append(price, turnaround);
  body.append(top, title, meta);
  trigger.append(media, body);
  article.appendChild(trigger);

  return article;
}

/**
 * Enable backdrop click dismissal when native `closedby="any"` is unsupported.
 */
export function attachBackdropDismissFallback(dialog) {
  if ('closedBy' in HTMLDialogElement.prototype) return;

  const isOutside = (event) => {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  let pressedOutside = false;
  dialog.addEventListener('pointerdown', (event) => {
    pressedOutside = isOutside(event);
  });
  dialog.addEventListener('pointerup', (event) => {
    if (pressedOutside && isOutside(event)) {
      dialog.close();
    }
    pressedOutside = false;
  });
}

export function initLookbook() {
  const grid = document.getElementById('lookbook-grid');
  const filterBar = document.getElementById('lookbook-filters');
  const lightbox = document.getElementById('lookbook-lightbox');

  if (!grid || !filterBar || !lightbox) return;

  const mediaSlot = document.getElementById('lightbox-media');
  const categoryEl = document.getElementById('lightbox-category');
  const titleEl = document.getElementById('lightbox-title');
  const idEl = document.getElementById('lightbox-id');
  const notesEl = document.getElementById('lightbox-notes');
  const priceEl = document.getElementById('lightbox-price');
  const turnaroundEl = document.getElementById('lightbox-turnaround');
  const closeBtn = document.getElementById('lightbox-close');
  const requestBtn = document.getElementById('lightbox-request-btn');

  let activeItem = null;
  let currentCategory = 'all';

  attachBackdropDismissFallback(lightbox);

  const openLightbox = (item) => {
    activeItem = item;
    mediaSlot.replaceChildren(buildEditorialFrame(item, { eager: true }));
    categoryEl.textContent = item.category;
    titleEl.textContent = item.title;
    idEl.textContent = item.id;
    notesEl.textContent = item.fabricNotes;
    priceEl.textContent = `${item.startingPrice} (${item.negotiableRange})`;
    turnaroundEl.textContent = item.turnaround;

    lightbox.showModal();
    closeBtn.focus();
  };

  const syncFilterCounts = () => {
    for (const btn of filterBar.querySelectorAll('.filter-btn')) {
      const cat = btn.dataset.category;
      const count = cat === 'all'
        ? LOOKBOOK_ITEMS.length
        : LOOKBOOK_ITEMS.filter((item) => item.category === cat).length;
      const baseLabel = btn.dataset.label || btn.textContent.replace(/\s*\(\d+\)$/, '');
      btn.dataset.label = baseLabel;
      btn.textContent = `${baseLabel} (${count})`;
    }
  };

  const renderGrid = (category) => {
    const items = category === 'all'
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((item) => item.category === category);

    grid.dataset.count = String(items.length);

    if (!items.length) {
      const empty = document.createElement('p');
      empty.className = 'lookbook-empty';
      empty.textContent = 'No lookbook pieces found in this category.';
      grid.replaceChildren(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    for (const item of items) {
      fragment.appendChild(createLookbookCard(item, openLightbox));
    }
    grid.replaceChildren(fragment);
  };

  const applyCategory = (nextCategory, { updateHash = false } = {}) => {
    const valid = nextCategory === 'all' || LOOKBOOK_ITEMS.some((i) => i.category === nextCategory);
    const resolved = valid ? nextCategory : 'all';
    currentCategory = resolved;

    for (const btn of filterBar.querySelectorAll('.filter-btn')) {
      btn.setAttribute('aria-pressed', String(btn.dataset.category === resolved));
    }
    renderGrid(resolved);

    if (updateHash && window.history?.replaceState) {
      const targetUrl = resolved === 'all'
        ? '#lookbook'
        : `#lookbook?category=${encodeURIComponent(resolved)}`;
      window.history.replaceState(null, '', targetUrl);
    }
  };

  filterBar.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');
    if (!button) return;

    const nextCategory = button.dataset.category;
    if (!nextCategory || nextCategory === currentCategory) return;

    applyCategory(nextCategory, { updateHash: true });
  });

  // External category route trigger (e.g. #lookbook?category=Bridal or ?style=BD-BR01)
  document.addEventListener('byens:filter-lookbook', (event) => {
    const { category, styleId } = event.detail || {};
    if (category) applyCategory(category);
    if (styleId) {
      const match = LOOKBOOK_ITEMS.find((i) => i.id.toLowerCase() === String(styleId).toLowerCase());
      if (match) openLightbox(match);
    }
  });

  closeBtn.addEventListener('click', () => {
    lightbox.close();
  });

  lightbox.addEventListener('close', () => {
    lightbox.returnValue = '';
  });

  requestBtn.addEventListener('click', () => {
    if (!activeItem) return;
    const selected = activeItem;
    lightbox.close();

    document.dispatchEvent(new CustomEvent('byens:request-style', {
      detail: {
        serviceCategory: selected.serviceKey,
        styleReference: `${selected.title} (${selected.id})`
      }
    }));
  });

  syncFilterCounts();
  renderGrid('all');
}
