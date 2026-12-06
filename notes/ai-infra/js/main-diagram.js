(() => {
  const { t } = window.AIInfra;
  const buttons = [...document.querySelectorAll('[data-module]')];
  const card = document.querySelector('#layer-preview');
  let active = buttons.find(button => button.getAttribute('aria-pressed') === 'true').dataset.module;

  function render({ announce = false } = {}) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.module === active));
    }
    card.querySelector('.preview-icon use').setAttribute('href', '#icon-' + active);
    card.querySelector('#preview-title').textContent = t(active + '.name');
    card.querySelector('#preview-text').textContent = t(active + '.summary');
    card.querySelector('#preview-metric').textContent = t(active + '.metric');
    card.querySelector('#preview-tech').textContent = t(active + '.representative');
    card.querySelector('#preview-link').href = './pages/' + active + '.html';
    if (announce) {
      card.querySelector('#layer-announcement').textContent = t('home.layerSelected', { layer: t(active + '.name') });
    }
  }

  for (const button of buttons) {
    button.addEventListener('click', event => {
      active = button.dataset.module;
      render({ announce: true });
      if (event.detail > 0 && matchMedia('(max-width: 670px)').matches) {
        const bounds = card.getBoundingClientRect();
        if (bounds.top > innerHeight - 160) card.scrollIntoView({ block: 'start' });
      }
    });
  }
  document.addEventListener('languagechange', () => render());
  render();
})();
