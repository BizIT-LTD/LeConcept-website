const menu = document.querySelector('.menu');
const navigation = document.querySelector('#nav');

if (menu && navigation) {
  menu.addEventListener('click', () => {
    const isOpen = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('open');
    document.body.classList.toggle('locked', !isOpen);
  });

  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) {
      menu.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('open');
      document.body.classList.remove('locked');
    }
  });
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('section, .service, .values article').forEach(element => observer.observe(element));
} else {
  document.querySelectorAll('section, .service, .values article').forEach(element => element.classList.add('visible'));
}
