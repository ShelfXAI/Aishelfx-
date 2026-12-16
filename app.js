import { LAUNCH_TARGET_MS, getCountdownParts } from './src/countdown.mjs';

const launchDate = new Date(LAUNCH_TARGET_MS);
const launchDateLabel = document.querySelector('#launch-date');
if (launchDateLabel) {
  launchDateLabel.dateTime = launchDate.toISOString();
  launchDateLabel.textContent = new Intl.DateTimeFormat('en', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  }).format(launchDate).toUpperCase();
}

const fields = {
  days: document.querySelector('#days'),
  hours: document.querySelector('#hours'),
  minutes: document.querySelector('#minutes'),
  seconds: document.querySelector('#seconds'),
};
const clock = document.querySelector('#countdown-clock');
const launchPassed = document.querySelector('#launch-passed');

function renderCountdown() {
  const parts = getCountdownParts(Date.now());
  for (const [unit, node] of Object.entries(fields)) {
    if (node) node.textContent = String(parts[unit]).padStart(unit === 'days' ? 2 : 2, '0');
  }
  if (launchPassed) launchPassed.hidden = Date.now() < LAUNCH_TARGET_MS;
  if (clock) clock.setAttribute('aria-label', `${parts.days} days, ${parts.hours} hours, ${parts.minutes} minutes, and ${parts.seconds} seconds until the AIShelfX launch`);
}

renderCountdown();
window.setInterval(renderCountdown, 1000);

const menuButton = document.querySelector('#menu-toggle');
const nav = document.querySelector('#main-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('is-open', !expanded);
  });
  nav.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }
  });
}

const previewButton = document.querySelector('#preview-toggle');
const placeholder = document.querySelector('#sender-placeholder');
const successPreview = document.querySelector('#success-preview');
const previewHelper = document.querySelector('#preview-helper');
if (previewButton && placeholder && successPreview) {
  previewButton.addEventListener('click', () => {
    const showPreview = previewButton.getAttribute('aria-pressed') !== 'true';
    previewButton.setAttribute('aria-pressed', String(showPreview));
    placeholder.hidden = showPreview;
    successPreview.hidden = !showPreview;
    previewButton.innerHTML = showPreview
      ? 'Back to registration <span aria-hidden="true">↗</span>'
      : 'Preview success screen <span aria-hidden="true">↗</span>';
    if (previewHelper) {
      previewHelper.textContent = showPreview
        ? 'This visual state is only a preview'
        : 'See how the confirmation screen will look';
    }
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());
