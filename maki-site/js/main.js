// ============================================================
// Maki – JavaScript
// Næsten alt er lavet med CSS. JavaScript bruges kun til:
// 1. Pauseknappen på hero-filmen
// 2. At lukke mobilmenuen, når man klikker på et link
// ============================================================


// 1. Pauseknap til hero-filmen (WCAG 2.2.2: indhold, der bevæger sig, skal kunne stoppes)
const video = document.getElementById('heroVideo');
const pauseBtn = document.getElementById('heroPause');

if (video && pauseBtn) {
  pauseBtn.addEventListener('click', () => {
    if (video.paused) {
      video.play();
      pauseBtn.classList.remove('is-paused');
      pauseBtn.setAttribute('aria-label', 'Sæt filmen på pause');
    } else {
      video.pause();
      pauseBtn.classList.add('is-paused');
      pauseBtn.setAttribute('aria-label', 'Afspil filmen');
    }
  });
}


// 2. Luk mobilmenuen, når man vælger et link
const navToggle = document.getElementById('nav-toggle');

document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    if (navToggle) navToggle.checked = false;
  });
});
