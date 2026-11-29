const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const button = document.querySelector('#again');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let frame;
function stop() {
  cancelAnimationFrame(frame);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}
function celebrate() {
  stop();
  if (motion.matches) return;
  const width = canvas.width = canvas.clientWidth;
  const height = canvas.height = canvas.clientHeight;
  const colors = ['#e5bd68','#fff0cb','#8be5bf','#79bdd0'];
  const pieces = Array.from({length:130}, (_, i) => ({
    x: Math.random()*width, y: -Math.random()*height,
    speed: 120+Math.random()*180, angle: Math.random()*6, color: colors[i%4]
  }));
  const start = performance.now();
  function draw(now) {
    const t = (now-start)/1000;
    ctx.clearRect(0,0,width,height);
    if (t > 4.8) return;
    ctx.globalAlpha = Math.min(1,4.8-t);
    for (const p of pieces) {
      ctx.save();
      ctx.translate(p.x+30*Math.sin(t*2+p.angle),p.y+t*p.speed);
      ctx.rotate(t*2+p.angle); ctx.fillStyle=p.color; ctx.fillRect(-3,-6,6,12); ctx.restore();
    }
    frame=requestAnimationFrame(draw);
  }
  frame=requestAnimationFrame(draw);
}
if (ctx) {
  button.hidden=motion.matches;
  button.addEventListener('click',celebrate);
  motion.addEventListener('change',()=>{stop();button.hidden=motion.matches;});
  celebrate();
}
