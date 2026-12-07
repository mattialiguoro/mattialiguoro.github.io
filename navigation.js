const root = document.documentElement;
const menu = document.querySelector('.nav-links');
const menuButton = document.querySelector('.menu-toggle');
const themeButton = document.querySelector('.theme-toggle');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const themes = ['system', 'dark', 'light'];

let theme = localStorage.getItem('color-theme');
if (!themes.includes(theme)) theme = 'system';

function applyTheme() {
  root.dataset.theme = theme === 'system' ? (systemDark.matches ? 'dark' : 'light') : theme;
  themeButton.textContent = { system: '◐', dark: '☾', light: '☀' }[theme];
  themeButton.setAttribute('aria-label', 'Change color theme. Current setting: ' + theme);
  themeButton.title = 'Color theme: ' + theme;
}

root.dataset.js = '';
menuButton.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

themeButton.addEventListener('click', () => {
  theme = themes[(themes.indexOf(theme) + 1) % themes.length];
  localStorage.setItem('color-theme', theme);
  applyTheme();
});

systemDark.addEventListener('change', applyTheme);
applyTheme();
