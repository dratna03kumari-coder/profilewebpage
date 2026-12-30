(() => {
  'use strict';

  const menu = document.querySelector('.menu');
  const navigation = document.querySelector('.links');
  const printButton = document.getElementById('print');

  function closeMenu() {
    navigation.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }

  if (menu && navigation) {
    menu.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(isOpen));
    });
    navigation.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  printButton?.addEventListener('click', () => window.print());

  // Keep content visible when motion is disabled or unsupported.
  if ('IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.06 });

    document.querySelectorAll('main > .section').forEach(section => {
      section.classList.add('reveal');
      observer.observe(section);
    });
    document.documentElement.classList.add('motion-ready');
  }

  function illustrationFor(title, isTeaching) {
    const text = title.toLowerCase();
    if (text.includes('network')) return 'network';
    if (text.includes('cloud')) return 'cloud';
    if (text.includes('design pattern') || text.includes('uml')) return 'design';
    if (text.includes('database')) return 'data';
    if (text.includes('iot') || text.includes('internet of things')) return 'device';
    if (text.includes('data') || text.includes('algorithm')) return 'chart';
    return isTeaching ? 'book' : 'award';
  }

  document.querySelectorAll('.card').forEach(card => {
    const title = card.querySelector('h3')?.textContent || '';
    const illustration = illustrationFor(title, Boolean(card.closest('#teaching')));
    const wrapper = document.createElement('div');
    wrapper.className = 'card-illustration';
    wrapper.setAttribute('aria-hidden', 'true');

    const image = document.createElement('img');
    image.src = 'assets/images/' + illustration + '.svg';
    image.alt = '';
    image.width = 46;
    image.height = 42;
    image.loading = 'lazy';
    image.decoding = 'async';

    wrapper.append(image);
    card.prepend(wrapper);
  });
})();

