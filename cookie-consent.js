(() => {
  const storageKey = 'kvl-petrova-cookie-choice';
  let savedChoice = null;

  try {
    savedChoice = localStorage.getItem(storageKey);
  } catch (_) {
    savedChoice = null;
  }

  if (savedChoice) return;

  const banner = document.createElement('section');
  banner.className = 'cookie-banner';
  banner.id = 'cookieBanner';
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-label', 'Настройки cookie');
  banner.setAttribute('aria-live', 'polite');
  banner.hidden = true;
  banner.innerHTML = `
    <div class="cookie-banner-copy">
      <span class="cookie-kicker">Немного о cookie</span>
      <h2>Давайте знакомиться бережно</h2>
      <p>Сайт использует только необходимые технические данные, чтобы корректно работать и запомнить ваш выбор. Подробнее — в <a href="cookies.html">политике cookie</a>.</p>
    </div>
    <div class="cookie-actions">
      <button class="cookie-button cookie-button-primary" type="button" data-cookie-choice="accepted">Принять</button>
      <button class="cookie-button cookie-button-secondary" type="button" data-cookie-choice="essential">Только необходимые</button>
    </div>
  `;

  document.body.append(banner);
  requestAnimationFrame(() => {
    banner.hidden = false;
    requestAnimationFrame(() => banner.classList.add('is-visible'));
  });

  banner.addEventListener('click', (event) => {
    const button = event.target.closest('[data-cookie-choice]');
    if (!button) return;

    try {
      localStorage.setItem(storageKey, button.dataset.cookieChoice);
    } catch (_) {
      // Окно можно закрыть, даже если хранилище браузера недоступно.
    }

    banner.classList.remove('is-visible');
    banner.addEventListener('transitionend', () => banner.remove(), { once: true });
    setTimeout(() => banner.remove(), 400);
  });
})();
