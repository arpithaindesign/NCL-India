function initCarousel({ trackId, prevId, nextId, pageId }) {
  const track = document.getElementById(trackId);
  const prevBtn = document.getElementById(prevId);
  const nextBtn = document.getElementById(nextId);
  const pageCurrent = document.getElementById(pageId);

  if (!track || !prevBtn || !nextBtn || !pageCurrent) return;

  const pageLabel = pageCurrent.parentElement;
  const cards = Array.from(track.children);
  // pages = distinct scroll positions, not cards: at wide viewports several
  // cards fit per view, so the last cards all resolve to the same max-scroll stop
  let stops = [];
  let index = 0;

  function computeStops() {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    stops = [];
    cards.forEach((card) => {
      const pos = Math.min(card.offsetLeft - track.offsetLeft, maxScroll);
      if (!stops.some((s) => Math.abs(s - pos) < 2)) stops.push(pos);
    });
    index = Math.min(index, stops.length - 1);
  }

  function update(scroll) {
    if (scroll) track.scrollTo({ left: stops[index], behavior: 'smooth' });
    pageCurrent.textContent = String(index + 1).padStart(2, '0');
    pageLabel.lastChild.textContent = ' / ' + String(stops.length).padStart(2, '0');
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === stops.length - 1;
  }

  prevBtn.addEventListener('click', () => {
    index = Math.max(0, index - 1);
    update(true);
  });

  nextBtn.addEventListener('click', () => {
    index = Math.min(stops.length - 1, index + 1);
    update(true);
  });

  window.addEventListener('resize', () => {
    computeStops();
    update(false);
  });

  computeStops();
  update(false);
}

initCarousel({ trackId: 'gateway-track', prevId: 'gateway-prev', nextId: 'gateway-next', pageId: 'gateway-page-current' });

document.querySelectorAll('.pathway-card__toggle').forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const card = toggle.closest('.pathway-card');
    const expanded = card.getAttribute('data-expanded') === 'true';
    if (!expanded) {
      // one open at a time: fold any open sibling as this one unfolds
      card.closest('.pathway-accordion').querySelectorAll('.pathway-card[data-expanded="true"]').forEach((open) => {
        open.setAttribute('data-expanded', 'false');
        open.querySelector('.pathway-card__toggle').setAttribute('aria-expanded', 'false');
      });
    }
    card.setAttribute('data-expanded', String(!expanded));
    toggle.setAttribute('aria-expanded', String(!expanded));
  });
});

document.querySelectorAll('.mod-card__toggle').forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const card = toggle.closest('.mod-card');
    const expanded = card.getAttribute('data-expanded') === 'true';
    card.setAttribute('data-expanded', String(!expanded));
    toggle.setAttribute('aria-expanded', String(!expanded));
  });
});

const revealTargets = document.querySelectorAll('.reveal');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (revealTargets.length && !prefersReducedMotion && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('is-visible'));
}
