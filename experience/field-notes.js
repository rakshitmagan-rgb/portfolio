const foundation = document.querySelector('.foundation');
const foundationSwitch = document.querySelector('.foundation-switch');
foundationSwitch?.addEventListener('click', () => {
  const pressed = foundationSwitch.getAttribute('aria-pressed') === 'true';
  foundationSwitch.setAttribute('aria-pressed', String(!pressed));
  foundation?.classList.toggle('signal-red', !pressed);
});

const twinToggle = document.querySelector('.twin-toggle');
twinToggle?.addEventListener('click', () => {
  const pressed = twinToggle.getAttribute('aria-pressed') === 'true';
  twinToggle.setAttribute('aria-pressed', String(!pressed));
  const label = twinToggle.querySelector('b');
  if (label) label.textContent = pressed ? 'ON' : 'OFF';
});

document.querySelectorAll('.puck[data-message]').forEach(puck => {
  puck.addEventListener('click', () => {
    const message = puck.dataset.message || '';
    puck.classList.toggle('toggled');
    const nearby = puck.parentElement?.querySelector('.puck-message');
    if (nearby) nearby.textContent = message;
    if (puck.classList.contains('mentor-sticker')) {
      puck.setAttribute('aria-label', `${message}. Mentoring sticker`);
    }
  });
});

const revealItems = document.querySelectorAll('.reveal');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold:.12, rootMargin:'0px 0px -7%' });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}

const dialLinks = [...document.querySelectorAll('.chapter-dial a')];
const sections = [...document.querySelectorAll('[data-chapter]')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    const visible = entries
      .filter(entry => entry.isIntersecting)
      .sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    dialLinks.forEach(link => {
      const active = link.hash === `#${visible.target.id}`;
      link.toggleAttribute('aria-current', active);
      if (active) link.setAttribute('aria-current','true');
    });
  }, { threshold:[.18,.35,.55], rootMargin:'-12% 0px -52%' });
  sections.forEach(section => observer.observe(section));
}

  if (!document.querySelector('.experience-to-top')) {
    const toTop = document.createElement('button');
    toTop.className = 'experience-to-top';
    toTop.type = 'button';
    toTop.setAttribute('aria-label', 'Go to top');
    toTop.innerHTML = '<span aria-hidden="true">↑</span><b>TOP</b>';
    toTop.addEventListener('click', () => window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    }));
    document.body.appendChild(toTop);

  }
