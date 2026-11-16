import { UI_TRANSLATIONS } from './i18n.js';

function readSetting(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function writeSetting(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The standalone FAQ still works when browser storage is unavailable.
  }
}

// Theme Management
function applyStandaloneTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  if (metaScheme) {
    metaScheme.setAttribute('content', theme === 'light' ? 'light' : (theme === 'dark' ? 'dark' : 'light dark'));
  }
}

const themeSelect = document.getElementById('standalone-theme-select');
const savedTheme = readSetting('legal_contract_theme', 'system');
applyStandaloneTheme(savedTheme);
if (themeSelect) {
  themeSelect.value = savedTheme;
  themeSelect.addEventListener('change', (e) => {
    const theme = e.target.value;
    applyStandaloneTheme(theme);
    writeSetting('legal_contract_theme', theme);
  });
}

try {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (readSetting('legal_contract_theme', 'system') === 'system') {
      applyStandaloneTheme('system');
    }
  });
} catch {
  // matchMedia may be unavailable in legacy environments.
}

// Language Management
const langSelect = document.getElementById('standalone-lang-select');
let currentLang = readSetting('legal_contract_ui_lang', 'ka');
if (langSelect) {
  langSelect.value = currentLang;
  langSelect.addEventListener('change', (e) => {
    currentLang = e.target.value;
    writeSetting('legal_contract_ui_lang', currentLang);
    applyTranslations(currentLang);
  });
}

function applyTranslations(lang) {
  const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.setAttribute('placeholder', dict[key]);
  });
}

// FAQ Accordion Interaction
const accordion = document.getElementById('standalone-faq-accordion');
if (accordion) {
  accordion.querySelectorAll('.faq-accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.closest('.faq-accordion-item');
      item.classList.toggle('open');
    });
  });
}

// FAQ Search & Filter
const searchInput = document.getElementById('standalone-faq-search');
const filterChips = document.querySelectorAll('.faq-chip');
const emptyState = document.getElementById('standalone-faq-empty');

let activeFilter = 'all';

function filterFAQ() {
  const query = (searchInput ? searchInput.value : '').toLowerCase().trim();
  const items = accordion ? accordion.querySelectorAll('.faq-accordion-item') : [];
  let visibleCount = 0;

  items.forEach(item => {
    const cat = item.getAttribute('data-faq-category');
    const text = item.textContent.toLowerCase();
    const matchesCategory = activeFilter === 'all' || cat === activeFilter;
    const matchesQuery = !query || text.includes(query);

    if (matchesCategory && matchesQuery) {
          item.classList.remove('faq-search-hidden');
      visibleCount++;
    } else {
          item.classList.add('faq-search-hidden');
    }
  });

  if (emptyState) {
        emptyState.classList.toggle('visible', visibleCount === 0);
  }
}

if (searchInput) {
  searchInput.addEventListener('input', filterFAQ);
}

filterChips.forEach(chip => {
  chip.addEventListener('click', (e) => {
    filterChips.forEach(c => c.classList.remove('active'));
    e.currentTarget.classList.add('active');
    activeFilter = e.currentTarget.getAttribute('data-faq-filter');
    filterFAQ();
  });
});

// Initial Translation load
applyTranslations(currentLang);
