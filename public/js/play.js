'use strict';
// All ways to play remain visible and usable without JavaScript.

const tabs = document.querySelector('.play-tabs');
if (tabs) {
  tabs.hidden = false;
  const buttons = [...tabs.querySelectorAll('.play-tab')];
  const panels = [...document.querySelectorAll('[data-play-panel]')];
  function selectFilter(filter) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', button.dataset.playFilter === filter ? 'true' : 'false');
    }
    for (const panel of panels) {
      panel.hidden = filter !== 'all' && panel.dataset.playPanel !== filter;
    }
  }
  for (const button of buttons) {
    button.addEventListener('click', () => selectFilter(button.dataset.playFilter || 'all'));
  }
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
