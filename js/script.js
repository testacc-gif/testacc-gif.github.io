'use strict';

const root = document.documentElement;
const themeToggle = document.querySelector('[data-theme-toggle]');
const themeLabel = document.querySelector('[data-theme-label]');

function applyTheme(theme, savePreference) {
  root.dataset.theme = theme;
  const nextThemeLabel = theme === 'dark' ? 'Light mode' : 'Dark mode';

  if (themeLabel) {
    themeLabel.textContent = nextThemeLabel;
  }
  if (themeToggle) {
    themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  }

  if (savePreference) {
    try {
      window.localStorage.setItem('raul-portfolio-theme', theme);
    } catch (error) {
      console.warn('Theme changed for this visit, but the preference could not be saved.', error);
    }
  }
}

try {
  const savedTheme = window.localStorage.getItem('raul-portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    applyTheme(savedTheme, false);
  }
} catch (error) {
  console.warn('Saved theme preference could not be read; using the default dark theme.', error);
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
  });
}

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-navigation');

function closeNavigation() {
  if (!menuToggle || !navigation) {
    return;
  }

  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  navigation.classList.remove('is-open');
}

if (menuToggle && navigation) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      closeNavigation();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeNavigation();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) {
      closeNavigation();
    }
  });
}

const loader = document.querySelector('.page-loader');
if (loader) {
  const finishLoading = () => {
    window.setTimeout(() => loader.classList.add('is-done'), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 350);
  };

  window.addEventListener('load', finishLoading, { once: true });
}

root.classList.add('js-ready');
const revealItems = document.querySelectorAll('.reveal');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const scrollProgress = document.querySelector('#scroll-progress');
function updateScrollProgress() {
  if (!scrollProgress) {
    return;
  }

  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
}

window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();

const journeyItems = Array.from(document.querySelectorAll('.journey-item'));
const journeyProgress = document.querySelector('.journey-progress');
const journeyCount = document.querySelector('[data-journey-count]');

function updateJourneyProgress() {
  if (!journeyProgress || journeyItems.length === 0) {
    return;
  }

  const openCount = journeyItems.filter((item) => item.open).length;
  const percentage = (openCount / journeyItems.length) * 100;
  const progressBar = journeyProgress.querySelector('span');

  journeyProgress.setAttribute('aria-valuenow', String(openCount));
  journeyProgress.setAttribute('aria-valuetext', `${openCount} of ${journeyItems.length} journey markers open`);
  if (progressBar) {
    progressBar.style.width = `${percentage}%`;
  }
  if (journeyCount) {
    journeyCount.textContent = `${openCount} / ${journeyItems.length} MARKERS OPEN`;
  }
}

journeyItems.forEach((item) => item.addEventListener('toggle', updateJourneyProgress));
updateJourneyProgress();

const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const cursorAura = document.querySelector('.cursor-aura');

if (finePointer && !reducedMotion && cursorAura) {
  window.addEventListener('pointermove', (event) => {
    cursorAura.style.left = `${event.clientX}px`;
    cursorAura.style.top = `${event.clientY}px`;
    cursorAura.classList.add('is-visible');
  }, { passive: true });

  document.addEventListener('pointerover', (event) => {
    cursorAura.classList.toggle('is-active', Boolean(event.target.closest('a, button, summary')));
  });

  document.addEventListener('pointerout', (event) => {
    if (!event.relatedTarget) {
      cursorAura.classList.remove('is-visible', 'is-active');
    }
  });
}

if (finePointer && !reducedMotion) {
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const bounds = card.getBoundingClientRect();
      const horizontalPosition = (event.clientX - bounds.left) / bounds.width;
      const verticalPosition = (event.clientY - bounds.top) / bounds.height;
      const tiltX = (0.5 - verticalPosition) * 5;
      const tiltY = (horizontalPosition - 0.5) * 5;

      card.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
      card.classList.add('is-tilting');
    });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
      card.classList.remove('is-tilting');
    });
  });
}
