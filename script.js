/* ==========================================================================
   1. LIGHT / DARK THEME TOGGLE
   Remembers the visitor's choice and starts in light mode if their
   device is set to light.
   ========================================================================== */
const themeToggle = document.getElementById('theme-toggle');

function setTheme(isLight) {
  document.body.classList.toggle('light-mode', isLight);
  themeToggle.setAttribute('aria-pressed', String(isLight));
  themeToggle.textContent = isLight ? 'Dark mode' : 'Light mode';
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem('theme');
} catch (error) {
  // Storage can be blocked in private browsing; the toggle still works.
}

const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
setTheme(savedTheme ? savedTheme === 'light' : prefersLight);

themeToggle.addEventListener('click', () => {
  const isLight = !document.body.classList.contains('light-mode');
  setTheme(isLight);
  try {
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  } catch (error) {
    // Ignore; the theme just won't be remembered.
  }
});

/* ==========================================================================
   2. SCROLL REVEAL ANIMATIONS
   Skipped for visitors who turn on "reduce motion" in their settings.
   ========================================================================== */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (typeof ScrollReveal !== 'undefined' && !reduceMotion) {
  const sr = ScrollReveal({
    distance: '30px',
    duration: 700,
    easing: 'ease-out',
    reset: false,
    cleanup: true // removes inline styles after reveal so CSS hover effects still work
  });

  sr.reveal('#hero', { origin: 'top' });
  sr.reveal('#about figure', { origin: 'left' });
  sr.reveal('#about article', { origin: 'bottom', interval: 150 });
  sr.reveal('#projects article', { origin: 'bottom', interval: 200 });
  sr.reveal('#contact', { origin: 'bottom' });
}
