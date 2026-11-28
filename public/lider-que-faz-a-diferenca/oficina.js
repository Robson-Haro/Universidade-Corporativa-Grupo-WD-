const player = document.querySelector('video');
if (player) {
  const start = document.querySelector('#start-media');
  const options = Array.from(document.querySelectorAll('[data-film]'));
  let active = 0;
  function play() {
    player.play().catch(error => {
      if (error.name !== 'AbortError') start.hidden = false;
    });
  }
  function select(index) {
    active = index;
    const number = options[index].dataset.film;
    player.poster = 'capa-' + number + '.jpg';
    player.src = 'video-' + number + '.mp4';
    player.setAttribute('aria-label', 'Vídeo ' + number);
    options.forEach((option, i) => option.setAttribute('aria-pressed', String(i === index)));
    play();
  }
  options.forEach((button, i) => button.addEventListener('click', () => select(i)));
  player.addEventListener('playing', () => { start.hidden = true; });
  player.addEventListener('ended', () => {
    if (active + 1 < options.length) select(active + 1);
  });
  start.addEventListener('click', play);
  play();
}
const plan = document.querySelector('#plan');
if (plan) {
  const key = 'wd-modulo4-plano';
  try {
    const values = JSON.parse(localStorage.getItem(key) || '{}');
    for (const field of plan.querySelectorAll('textarea')) field.value = values[field.name] || '';
  } catch {}
  plan.addEventListener('submit', event => {
    event.preventDefault();
    try {
      localStorage.setItem(key, JSON.stringify(Object.fromEntries(new FormData(plan))));
      plan.querySelector('output').textContent = 'Plano salvo neste dispositivo.';
    } catch { plan.querySelector('output').textContent = 'Armazenamento indisponível neste navegador.'; }
  });
}
