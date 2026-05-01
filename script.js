const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
const dpr = () => window.devicePixelRatio || 1;

const stars = Array.from({ length: 180 }, () => ({
  x: Math.random(), y: Math.random(), z: Math.random() * 0.9 + 0.1,
  vx: (Math.random() - 0.5) * 0.0015, vy: (Math.random() - 0.5) * 0.0015
}));

function resize() {
  canvas.width = innerWidth * dpr();
  canvas.height = innerHeight * dpr();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const s of stars) {
    s.x += s.vx * s.z;
    s.y += s.vy * s.z;
    if (s.x < 0 || s.x > 1) s.vx *= -1;
    if (s.y < 0 || s.y > 1) s.vy *= -1;
    const r = s.z * 2.2 * dpr();
    ctx.beginPath();
    ctx.fillStyle = `rgba(130, 228, 255, ${0.3 + s.z * 0.7})`;
    ctx.arc(s.x * canvas.width, s.y * canvas.height, r, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(draw);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible'));
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const cards = document.querySelectorAll('[data-tilt]');
cards.forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg) translateZ(8px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

const holoWrap = document.getElementById('holoWrap');
addEventListener('mousemove', (e) => {
  const x = (e.clientX / innerWidth - 0.5) * 10;
  const y = (e.clientY / innerHeight - 0.5) * -10;
  holoWrap.style.transform = `rotateX(${y.toFixed(2)}deg) rotateY(${x.toFixed(2)}deg)`;
});

addEventListener('resize', resize);
resize();
requestAnimationFrame(draw);
