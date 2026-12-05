const scene = document.querySelector('#party-scene');
const preferred = scene.parentElement.querySelector('source');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const toggle = document.querySelector('#party-toggle');
const again = document.querySelector('#again');
let playing = !motion.matches;
function display(play, restart = false) {
  playing = play;
  preferred.removeAttribute('srcset');
  scene.src = play ? 'festa-wd.gif' + (restart ? '?inicio=' + Date.now() : '') : 'festa-pausa.png';
  toggle.textContent = play ? 'Pausar animação' : 'Animar a festa';
}
toggle.textContent = playing ? 'Pausar animação' : 'Animar a festa';
toggle.addEventListener('click', () => display(!playing));
again.addEventListener('click', () => display(true, true));
motion.addEventListener('change', () => display(!motion.matches));
