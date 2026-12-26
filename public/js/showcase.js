'use strict';
// Ordinary content, links, and screenshots remain usable without JavaScript.

const sceneTabs = document.querySelector('.hero-scene-tabs');
if (sceneTabs) {
  sceneTabs.hidden = false;
  const img = document.querySelector('#hero-scene-img');
  const caption = document.querySelector('#hero-scene-caption');
  const buttons = [...sceneTabs.querySelectorAll('.hero-scene-tab')];
  for (const button of buttons) {
    button.addEventListener('click', () => {
      if (!img || !caption) return;
      img.src = button.dataset.sceneSrc || img.src;
      img.alt = button.dataset.sceneAlt || img.alt;
      caption.textContent = button.dataset.sceneCaption || caption.textContent;
      for (const other of buttons) {
        other.setAttribute('aria-pressed', other === button ? 'true' : 'false');
      }
    });
  }
}

const finder = document.querySelector('.mode-finder');
if (finder) {
  finder.hidden = false;
  const search = document.querySelector('#mode-search');
  const style = document.querySelector('#mode-style');
  const cards = [...document.querySelectorAll('.mode-card')];
  function filterModes() {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const card of cards) {
      card.hidden = !((style.value === 'all' || card.dataset.style === style.value) && terms.every(term => card.dataset.search.includes(term)));
      if (!card.hidden) visible++;
    }
    document.querySelector('#mode-count').textContent = `${visible} of ${cards.length} modes shown`;
    document.querySelector('#mode-empty').hidden = visible > 0;
  }
  search.addEventListener('input', filterModes);
  style.addEventListener('change', filterModes);
  filterModes();
}

const viewer = document.querySelector('#screenshot-viewer');
if (viewer && typeof viewer.showModal === 'function') {
  let opener;
  for (const link of document.querySelectorAll('.gallery-link')) {
    link.addEventListener('click', event => {
      event.preventDefault();
      opener = link;
      const full = document.querySelector('#screenshot-full');
      full.src = link.href;
      full.alt = link.dataset.caption;
      document.querySelector('#screenshot-caption').textContent = link.dataset.caption;
      viewer.showModal();
    });
  }
  document.querySelector('#gallery-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => opener?.focus());
}

for (const button of document.querySelectorAll('.copy-button[data-copy]')) {
  button.addEventListener('click', async () => {
    const value = button.dataset.copy || '';
    const status = button.parentElement?.querySelector('.copy-status');
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(value);
      } else {
        throw new Error('clipboard unavailable');
      }
      if (status) status.textContent = 'Copied';
      setTimeout(() => { if (status && status.textContent === 'Copied') status.textContent = ''; }, 2400);
    } catch {
      if (status) status.textContent = 'Select address to copy';
    }
  });
}
