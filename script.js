// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Shared Lightbox functionality (Gallery + Shop)
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxMedium = document.getElementById('lightbox-medium');
const lightboxDesc = document.getElementById('lightbox-desc');
const closeBtn = document.getElementById('lightbox-close');

function openLightbox({ src, alt, title, subtitle, desc }) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightboxTitle.textContent = title;
  lightboxMedium.textContent = subtitle;
  lightboxDesc.textContent = desc;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

// Gallery cards
document.querySelectorAll('.art-card').forEach((card) => {
  card.addEventListener('click', () => {
    const img = card.querySelector('img');
    openLightbox({
      src: img.src,
      alt: img.alt,
      title: card.dataset.title,
      subtitle: card.dataset.medium,
      desc: card.dataset.desc,
    });
  });
});

// Shop product images
document.querySelectorAll('.product-image img').forEach((img) => {
  img.addEventListener('click', () => {
    const card = img.closest('.product-card');
    openLightbox({
      src: img.src,
      alt: img.alt,
      title: card.querySelector('h3').textContent,
      subtitle: card.querySelector('.price').textContent,
      desc: card.querySelector('p').textContent,
    });
  });
});

// Close handlers (X button, backdrop click, and Escape key)
closeBtn.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('open')) {
    closeLightbox();
  }
});
