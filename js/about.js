import { UI_TRANSLATIONS } from './i18n.js';

const VALID_THEMES = ['system', 'light', 'dark'];
const VALID_LANGS = ['ka', 'en', 'ru'];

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
  const validTheme = VALID_THEMES.includes(theme) ? theme : 'system';
  document.documentElement.setAttribute('data-theme', validTheme);
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  if (metaScheme) {
    metaScheme.setAttribute('content', validTheme === 'light' ? 'light' : (validTheme === 'dark' ? 'dark' : 'light dark'));
  }
}

const themeSelect = document.getElementById('standalone-theme-select');
const rawTheme = readSetting('legal_contract_theme', 'system');
const savedTheme = VALID_THEMES.includes(rawTheme) ? rawTheme : 'system';
applyStandaloneTheme(savedTheme);
if (themeSelect) {
  themeSelect.value = savedTheme;
  themeSelect.addEventListener('change', (e) => {
    const theme = VALID_THEMES.includes(e.target.value) ? e.target.value : 'system';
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
const rawLang = readSetting('legal_contract_ui_lang', 'ka');
let currentLang = VALID_LANGS.includes(rawLang) ? rawLang : 'ka';
if (langSelect) {
  langSelect.value = currentLang;
  langSelect.addEventListener('change', (e) => {
    currentLang = VALID_LANGS.includes(e.target.value) ? e.target.value : 'ka';
    writeSetting('legal_contract_ui_lang', currentLang);
    applyTranslations(currentLang);
  });
}

function applyTranslations(lang) {
  const resolvedLang = VALID_LANGS.includes(lang) ? lang : 'ka';
  document.documentElement.lang = resolvedLang;
  const dict = UI_TRANSLATIONS[resolvedLang] || UI_TRANSLATIONS.ka;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = key === 'nav.back_to_app' ? dict[key].replace(/^←\s*/, '') : dict[key];
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) {
      el.setAttribute('placeholder', dict[key]);
      if (el.hasAttribute('aria-label')) el.setAttribute('aria-label', dict[key]);
    }
  });
}

// FAQ Accordion Interaction
const accordion = document.getElementById('standalone-faq-accordion');
if (accordion) {
  accordion.querySelectorAll('.faq-accordion-header').forEach(header => {
    const initialItem = header.closest('.faq-accordion-item');
    header.setAttribute('aria-expanded', String(Boolean(initialItem && initialItem.classList.contains('open'))));
    const toggle = () => {
      const item = header.closest('.faq-accordion-item');
      if (!item) return;
      const open = item.classList.toggle('open');
      header.setAttribute('aria-expanded', String(open));
    };
    header.addEventListener('click', toggle);
    if (header.tagName !== 'BUTTON') {
      header.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
          e.preventDefault();
          toggle();
        }
      });
    }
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
