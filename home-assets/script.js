function initCarousel({ trackId, prevId, nextId, pageId }) {
  const track = document.getElementById(trackId);
  const prevBtn = document.getElementById(prevId);
  const nextBtn = document.getElementById(nextId);
  const pageCurrent = document.getElementById(pageId);

  if (!track || !prevBtn || !nextBtn || !pageCurrent) return;

  const cards = Array.from(track.children);
  let index = 0;

  function update() {
    const card = cards[index];
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    pageCurrent.textContent = String(index + 1).padStart(2, '0');
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === cards.length - 1;
  }

  prevBtn.addEventListener('click', () => {
    index = Math.max(0, index - 1);
    update();
  });

  nextBtn.addEventListener('click', () => {
    index = Math.min(cards.length - 1, index + 1);
    update();
  });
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

// The scroll-linked fade-reveal IntersectionObserver was removed on Harsh's
// instruction, 15 Aug 2026 — no progressive scroll on either page.

// Whole degree card acts as a link to the card's media href; real links
// inside the card (the arrow CTA) still handle themselves. Only the image
// and arrow button animate on hover - the card itself never moves.
document.querySelectorAll('.course-card').forEach((card) => {
  const link = card.querySelector('.course-card__media');
  if (!link) return;
  card.addEventListener('click', (event) => {
    if (event.target.closest('a')) return;
    link.click();
  });
});
