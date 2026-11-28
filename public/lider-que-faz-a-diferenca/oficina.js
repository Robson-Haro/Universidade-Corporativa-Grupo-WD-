const player = document.querySelector('#screen');
if (player) {
  for (const button of document.querySelectorAll('[data-film]')) {
    button.addEventListener('click', () => {
      const number = button.dataset.film;
      player.pause();
      player.poster = 'capa-' + number + '.jpg';
      player.src = 'video-' + number + '.mp4';
      player.setAttribute('aria-label', 'Vídeo ' + number);
      for (const option of document.querySelectorAll('[data-film]')) option.setAttribute('aria-pressed', String(option === button));
      player.load();
    });
  }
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
