const scene  = document.getElementById('gift-scene');
const card   = document.getElementById('reveal-card');
const hint   = document.getElementById('tap-hint');
let opened   = false;

scene.addEventListener('click', () => {
  if (opened) return;
  opened = true;
  scene.classList.add('opened');
  hint.style.display = 'none';

  setTimeout(() => {
    card.classList.add('show');
    setTimeout(() => {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 300);
    launchHearts();
  }, 600);
});

// ── HEARTS ──
function launchHearts() {
  const syms = ['💗','🌙','✨','💗','🌹'];
  for (let i = 0; i < 26; i++) {
    setTimeout(() => {
      const h = document.createElement('div');
      h.className = 'float-p';
      h.textContent = syms[Math.floor(Math.random() * syms.length)];
      h.style.cssText += `left:${Math.random()*100}vw;font-size:${.85+Math.random()*1.3}rem;animation-duration:${2.2+Math.random()*2.4}s;`;
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 5200);
    }, i * 130);
  }
}

// ── BACKGROUND CANVAS ──
const canvas = document.getElementById('canvas');
const ctx    = canvas.getContext('2d');
function resizeCanvas() { canvas.width = innerWidth; canvas.height = innerHeight; }
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const bgParticles = Array.from({ length: 50 }, () => ({
  x: Math.random(), y: Math.random(),
  r: Math.random()*.8+.2,
  vx:(Math.random()-.5)*.15, vy:(Math.random()-.5)*.15,
  a: Math.random(), da:(Math.random()-.5)*.006,
  c: Math.random()>.5 ? '201,168,76' : '201,107,138'
}));

function drawCanvas() {
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0,0,W,H);
  bgParticles.forEach(p => {
    p.x += p.vx/W; p.y += p.vy/H;
    p.a += p.da;
    if (p.a<.05||p.a>.85) p.da*=-1;
    if (p.x<0) p.x=1; if (p.x>1) p.x=0;
    if (p.y<0) p.y=1; if (p.y>1) p.y=0;
    const px=p.x*W, py=p.y*H;
    const g=ctx.createRadialGradient(px,py,0,px,py,p.r*6);
    g.addColorStop(0,`rgba(${p.c},${p.a})`);
    g.addColorStop(1,`rgba(${p.c},0)`);
    ctx.beginPath(); ctx.arc(px,py,p.r*6,0,Math.PI*2);
    ctx.fillStyle=g; ctx.fill();
  });
  requestAnimationFrame(drawCanvas);
}
drawCanvas();
