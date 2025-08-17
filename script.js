// Mobile menu
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger?.addEventListener('click', ()=>{
  const open = nav.style.display === 'block';
  nav.style.display = open ? 'none' : 'block';
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Before/After slider
const range = document.getElementById('baRange');
const slider = document.getElementById('baSlider');
if (range && slider) {
  range.addEventListener('input', e => {
    const v = e.target.value;
    const afterImg = slider.querySelectorAll('img')[1];
    afterImg.style.clipPath = `inset(0 0 0 ${v}%)`;
  });
}

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
document.querySelectorAll('[data-lightbox]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    const href = el.getAttribute('href');
    lightboxImg.src = href;
    lightbox.classList.add('show');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});
lightboxClose.addEventListener('click', ()=>{
  lightbox.classList.remove('show');
  lightbox.setAttribute('aria-hidden', 'true');
});
lightbox.addEventListener('click', (e)=>{
  if (e.target === lightbox) lightboxClose.click();
});
