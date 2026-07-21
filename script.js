const siteLoader = document.querySelector('#siteLoader');
const loaderStartedAt = performance.now();

const hideSiteLoader = () => {
  if (!siteLoader || siteLoader.classList.contains('is-hidden')) return;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const minimumTime = reduceMotion ? 0 : 800;
  const delay = Math.max(0, minimumTime - (performance.now() - loaderStartedAt));
  setTimeout(() => {
    siteLoader.classList.add('is-hidden');
    siteLoader.addEventListener('transitionend', () => siteLoader.remove(), { once: true });
  }, delay);
};

if (document.readyState === 'complete') hideSiteLoader();
else addEventListener('load', hideSiteLoader, { once: true });

const header = document.querySelector('#siteHeader');
const menuButton = document.querySelector('#menuButton');
const mobileNav = document.querySelector('#mobileNav');
const scrollProgress = document.querySelector('#scrollProgress');

const updateScrollProgress = () => {
  if (!scrollProgress) return;
  const scrollable = document.documentElement.scrollHeight - innerHeight;
  const progress = scrollable > 0 ? Math.min(1, Math.max(0, scrollY / scrollable)) : 0;
  scrollProgress.style.transform = `scaleX(${progress})`;
};

addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', scrollY > 24);
  updateScrollProgress();
}, { passive: true });
updateScrollProgress();

menuButton?.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  menuButton.classList.toggle('open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  if (isOpen) mobileNav.querySelector('a')?.focus();
});

mobileNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  mobileNav.classList.remove('open');
  menuButton.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !mobileNav?.classList.contains('open')) return;
  mobileNav.classList.remove('open');
  menuButton.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.focus();
});

const projectItems = [...document.querySelectorAll('[data-accordion] .project-item')];

projectItems.forEach((item, index) => {
  const button = item.querySelector(':scope > button');
  const content = item.querySelector(':scope > .project-content');
  if (!button || !content) return;

  const contentId = content.id || `project-content-${index + 1}`;
  content.id = contentId;
  button.setAttribute('aria-controls', contentId);
  button.setAttribute('aria-expanded', 'false');
  content.setAttribute('aria-hidden', 'true');
  item.classList.remove('open');

  button.addEventListener('click', () => {
    const willOpen = !item.classList.contains('open');
    projectItems.forEach((project) => {
      project.classList.remove('open');
      project.querySelector(':scope > button')?.setAttribute('aria-expanded', 'false');
      project.querySelector(':scope > .project-content')?.setAttribute('aria-hidden', 'true');
    });
    if (willOpen) {
      item.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
      content.setAttribute('aria-hidden', 'false');
    }
  });
});

const contactForm = document.querySelector('#contactForm');
contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = document.querySelector('#formStatus');
  status.classList.add('show');
  contactForm.reset();
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((item, index) => {
    item.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 55}ms`);
    observer.observe(item);
  });
} else {
  document.querySelectorAll('.reveal').forEach((item) => item.classList.add('visible'));
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;
const hero = document.querySelector('.hero');
const parallaxItems = [...document.querySelectorAll('[data-parallax]')];

if (!reducedMotion && finePointer && hero && parallaxItems.length) {
  let frame = 0;
  hero.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      parallaxItems.forEach((item) => {
        const depth = Number(item.dataset.parallax || 1);
        item.style.setProperty('--motion-x', `${x * depth * 16}px`);
        item.style.setProperty('--motion-y', `${y * depth * 12}px`);
      });
    });
  });
  hero.addEventListener('pointerleave', () => {
    parallaxItems.forEach((item) => {
      item.style.setProperty('--motion-x', '0px');
      item.style.setProperty('--motion-y', '0px');
    });
  });
}

if (!reducedMotion && finePointer) {
  document.querySelectorAll('.button, .cloud-button').forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      button.style.translate = `${(event.clientX - rect.left - rect.width / 2) * .08}px ${(event.clientY - rect.top - rect.height / 2) * .08}px`;
    });
    button.addEventListener('pointerleave', () => { button.style.translate = ''; });
  });
}
