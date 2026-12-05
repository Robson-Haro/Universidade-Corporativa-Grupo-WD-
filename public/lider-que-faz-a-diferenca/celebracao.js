const scene = document.querySelector('#party-scene');
const toggle = document.querySelector('#party-toggle');
const again = document.querySelector('#again');
let playing = true;
function display(play, restart = false) {
  playing = play;
  scene.parentElement.querySelector('source')?.removeAttribute('srcset');
  scene.src = play ? 'festa-wd.gif' + (restart ? '?inicio=' + Date.now() : '') : 'festa-pausa.png';
  toggle.textContent = play ? 'Pausar animação' : 'Animar a festa';
}
toggle.addEventListener('click', () => display(!playing));
again.addEventListener('click', () => display(true, true));
window.addEventListener('pageshow', event => { if (event.persisted) display(true); });
