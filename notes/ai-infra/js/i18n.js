(() => {
  const key = 'ai-infra.language';
  const dictionaries = window.LOCALES ?? {};
  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch {
    // The browser language is available even when storage is disabled.
  }
  let language = Object.hasOwn(dictionaries, saved)
    ? saved
    : /^zh/i.test(navigator.language) ? 'zh' : 'en';

  function t(path, values = {}) {
    const parts = path.split('.');
    const lookup = dictionary => parts.reduce((value, part) => value?.[part], dictionary);
    const entry = lookup(dictionaries[language]) ?? lookup(dictionaries.en);
    return typeof entry === 'string'
      ? entry.replace(/\{(\w+)\}/g, (token, name) => values[name] ?? token)
      : entry;
  }

  function translate() {
    document.documentElement.lang = language === 'zh' ? 'zh-Hans' : 'en';
    for (const node of document.querySelectorAll('[data-i18n]')) {
      const value = t(node.dataset.i18n);
      if (typeof value === 'string' && value.trim()) node.textContent = value;
    }
    for (const [key, attribute] of [['i18nLabel', 'aria-label'], ['i18nTitle', 'title'], ['i18nContent', 'content']]) {
      for (const node of document.querySelectorAll('[data-' + key.replace(/[A-Z]/g, char => '-' + char.toLowerCase()) + ']')) {
        const value = t(node.dataset[key]);
        if (typeof value === 'string' && value.trim()) node.setAttribute(attribute, value);
      }
    }
    for (const button of document.querySelectorAll('[data-language]')) {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    }
    document.dispatchEvent(new Event('languagechange'));
  }

  function number(value, maximumFractionDigits = 1) {
    return new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits }).format(value);
  }

  window.AIInfra = { t, number };

  for (const button of document.querySelectorAll('[data-language]')) {
    button.addEventListener('click', () => {
      language = button.dataset.language;
      try {
        localStorage.setItem(key, language);
      } catch {
        // The current page remains translated.
      }
      translate();
    });
  }

  const menu = document.querySelector('.module-menu');
  document.addEventListener('click', event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  for (const button of document.querySelectorAll('[data-reveal-demo]')) {
    button.addEventListener('click', event => {
      if (event.detail === 0 || !matchMedia('(max-width: 670px)').matches) return;
      requestAnimationFrame(() => {
        const diagram = document.querySelector(button.dataset.revealDemo);
        if (diagram.getBoundingClientRect().bottom > innerHeight - 16) {
          diagram.scrollIntoView({ block: 'start', behavior: 'instant' });
        }
      });
    });
  }
  translate();
})();
