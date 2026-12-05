const scene = document.querySelector('#party-scene');
const toggle = document.querySelector('#party-toggle');
const again = document.querySelector('#again');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
function setPlaying(playing) {
  if (playing) scene.unpauseAnimations();
  else scene.pauseAnimations();
  toggle.textContent = playing ? 'Pausar animação' : 'Animar a festa';
}
if (motion.matches) scene.setCurrentTime(1.4);
setPlaying(!motion.matches);
toggle.addEventListener('click', () => setPlaying(scene.animationsPaused()));
again.addEventListener('click', () => { scene.setCurrentTime(0); setPlaying(true); });
motion.addEventListener('change', () => setPlaying(!motion.matches));
