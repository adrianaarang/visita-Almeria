const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

navToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

siteNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

/* Carrusel de fotos por tarjeta + lightbox */

const mediaBlocks = Array.from(document.querySelectorAll('.beach-media'));

function setActiveImage(media, index) {
  const photos = media.querySelectorAll('.beach-photo');
  const dots = media.querySelectorAll('.dot');
  photos.forEach((img, i) => img.classList.toggle('active', i === index));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  media.dataset.active = index;
}

mediaBlocks.forEach(media => {
  media.dataset.active = 0;
  const dots = media.querySelectorAll('.dot');
  const photos = media.querySelectorAll('.beach-photo');

  dots.forEach((dot, i) => {
    dot.addEventListener('click', e => {
      e.stopPropagation();
      setActiveImage(media, i);
      resetAutoCycle(media);
    });
  });

  // Rotación automática suave, en pausa si el usuario interactúa
  media.autoTimer = setInterval(() => {
    const current = Number(media.dataset.active);
    setActiveImage(media, (current + 1) % photos.length);
  }, 4500);

  media.addEventListener('mouseenter', () => clearInterval(media.autoTimer));
  media.addEventListener('mouseleave', () => resetAutoCycle(media));

  media.addEventListener('click', () => openLightbox(media));
  media.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(media); }
  });
});

function resetAutoCycle(media) {
  clearInterval(media.autoTimer);
  const photos = media.querySelectorAll('.beach-photo');
  media.autoTimer = setInterval(() => {
    const current = Number(media.dataset.active);
    setActiveImage(media, (current + 1) % photos.length);
  }, 4500);
}

const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lbImage');
const lbTitle = document.getElementById('lbTitle');
const lbLoc = document.getElementById('lbLoc');
const lbDesc = document.getElementById('lbDesc');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');

let lbPhotos = [];
let lbIndex = 0;

function openLightbox(media) {
  const card = media.closest('.beach-card');
  lbPhotos = Array.from(media.querySelectorAll('.beach-photo'));
  lbIndex = Number(media.dataset.active) || 0;
  lbTitle.textContent = card.querySelector('h3').textContent;
  lbLoc.textContent = card.querySelector('.beach-loc') ? card.querySelector('.beach-loc').textContent : '';
  const descEl = card.querySelector('.beach-desc');
  if (descEl) {
    lbDesc.textContent = descEl.textContent;
  } else {
    const items = Array.from(card.querySelectorAll('.town-tag')).map(t => t.textContent);
    lbDesc.textContent = items.join(' · ');
  }
  showLbImage();
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  lbClose.focus();
}

function showLbImage() {
  const img = lbPhotos[lbIndex];
  lbImage.src = img.src;
  lbImage.alt = img.alt;
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
}

lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
lbPrev.addEventListener('click', () => { lbIndex = (lbIndex - 1 + lbPhotos.length) % lbPhotos.length; showLbImage(); });
lbNext.addEventListener('click', () => { lbIndex = (lbIndex + 1) % lbPhotos.length; showLbImage(); });

document.addEventListener('keydown', e => {
  if (lightbox.hidden) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lbPrev.click();
  if (e.key === 'ArrowRight') lbNext.click();
});
