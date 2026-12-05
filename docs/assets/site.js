const root = document.documentElement;
const themeButton = document.querySelector('.theme-button');
const themeColor = document.querySelector('meta[name="theme-color"]');
const darkPreference = matchMedia('(prefers-color-scheme: dark)');

function updateThemeButton() {
  const dark = root.dataset.theme === 'dark';
  themeButton.setAttribute('aria-label', dark ? themeButton.dataset.light : themeButton.dataset.dark);
  themeButton.title = themeButton.getAttribute('aria-label');
  themeColor.content = dark ? '#101c1d' : '#ffffff';
}

themeButton.hidden = false;
themeButton.addEventListener('click', () => {
  window.togglePortfolioTheme();
  updateThemeButton();
});
darkPreference.addEventListener('change', updateThemeButton);
updateThemeButton();

const navigation = document.querySelector('.nav');
const menu = document.querySelector('.menu-button');
const menuViewport = matchMedia('(max-width: 950px)');

function showMenu(expanded) {
  navigation.classList.toggle('expanded', expanded);
  menu.setAttribute('aria-expanded', String(expanded));
  const label = root.lang === 'en'
    ? (expanded ? 'Close menu' : 'Open menu')
    : (expanded ? 'Fechar menu' : 'Abrir menu');
  menu.setAttribute('aria-label', label);
}

menu.hidden = false;
menu.addEventListener('click', () => showMenu(menu.getAttribute('aria-expanded') !== 'true'));
menuViewport.addEventListener('change', () => showMenu(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    showMenu(false);
    menu.focus();
  }
});
navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (link && menu.getAttribute('aria-expanded') === 'true') {
    showMenu(false);
    const section = document.getElementById(link.hash.slice(1));
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  }
});

const language = document.querySelector('#language');
const languagePath = language.href;
function syncLanguageLink() {
  language.href = languagePath + window.location.hash;
}
window.addEventListener('hashchange', syncLanguageLink);
syncLanguageLink();

const filters = document.querySelector('.filters');
const filtersButtons = [...filters.querySelectorAll('button')];
const projects = [...document.querySelectorAll('.project')];
filters.hidden = false;

filters.addEventListener('click', (event) => {
  const chosen = event.target.closest('button');
  if (!chosen) return;
  const category = chosen.dataset.filter;
  for (const button of filtersButtons) button.setAttribute('aria-pressed', String(button === chosen));
  for (const project of projects) project.hidden = category !== 'all' && project.dataset.category !== category;
});

const preview = document.querySelector('.preview-dialog');
const previewTitle = document.querySelector('#preview-title');
const previewImage = preview.querySelector('img');

for (const link of document.querySelectorAll('[data-preview]')) {
  link.addEventListener('click', (event) => {
    if (!preview.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    previewTitle.textContent = link.dataset.preview;
    previewImage.alt = link.querySelector('img').alt;
    previewImage.src = link.href;
    preview.showModal();
  });
}

const navLinks = [...navigation.querySelectorAll('a')];
const sections = navLinks.map((link) => document.getElementById(link.hash.slice(1)));
let scheduled = false;
function updateSection() {
  scheduled = false;
  let active = null;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 150) active = section.id;
  }
  if (window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= root.scrollHeight) {
    active = sections.at(-1).id;
  }
  for (const link of navLinks) {
    if (link.hash === '#' + active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

window.addEventListener('scroll', () => {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(updateSection);
  }
}, { passive: true });
window.addEventListener('resize', updateSection);
updateSection();
