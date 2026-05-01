const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

const particles = Array.from({ length: 80 }, () => ({
  x: Math.random(),
  y: Math.random(),
  vx: (Math.random() - 0.5) * 0.0012,
  vy: (Math.random() - 0.5) * 0.0012,
  r: Math.random() * 2 + 0.4,
}));

function resize() {
  canvas.width = innerWidth * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > 1) p.vx *= -1;
    if (p.y < 0 || p.y > 1) p.vy *= -1;

    ctx.beginPath();
    ctx.fillStyle = 'rgba(146, 235, 255, 0.65)';
    ctx.arc(p.x * canvas.width, p.y * canvas.height, p.r * devicePixelRatio, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(draw);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.18 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

addEventListener('resize', resize);
resize();
requestAnimationFrame(draw);
