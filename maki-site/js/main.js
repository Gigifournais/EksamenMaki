// Pauseknap til hero-filmen (WCAG 2.2.2 Pause, Stop, Hide)
const video = document.getElementById('heroVideo');
const pauseBtn = document.getElementById('heroPause');
const pauseLabel = document.getElementById('heroPauseLabel');
const pauseIcon = pauseBtn ? pauseBtn.querySelector('.hero__pause-icon') : null;

if (video && pauseBtn) {
  pauseBtn.addEventListener('click', () => {
    if (video.paused) {
      video.play();
      pauseBtn.setAttribute('aria-pressed', 'false');
      pauseLabel.textContent = 'Sæt filmen på pause';
      pauseIcon.textContent = '❚❚';
    } else {
      video.pause();
      pauseBtn.setAttribute('aria-pressed', 'true');
      pauseLabel.textContent = 'Afspil filmen';
      pauseIcon.textContent = '▶';
    }
  });
}
