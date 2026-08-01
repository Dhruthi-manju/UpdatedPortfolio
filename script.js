// ---------- Aurora canvas backdrop ----------
const canvas = document.getElementById('aurora');
const ctx = canvas.getContext('2d');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let w, h, t = 0;

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const blobs = [
  { x: 0.2, y: 0.25, r: 0.5, color: '98,232,216', speed: 0.06 },
  { x: 0.8, y: 0.15, r: 0.45, color: '167,139,250', speed: 0.045 },
  { x: 0.55, y: 0.7, r: 0.55, color: '255,156,203', speed: 0.035 }
];

function drawAurora() {
  ctx.clearRect(0, 0, w, h);
  blobs.forEach((b, i) => {
    const cx = (b.x + Math.sin(t * b.speed + i) * 0.08) * w;
    const cy = (b.y + Math.cos(t * b.speed * 0.8 + i) * 0.08) * h;
    const r = b.r * Math.max(w, h);
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    grad.addColorStop(0, `rgba(${b.color},0.18)`);
    grad.addColorStop(1, `rgba(${b.color},0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  });
  t += 0.6;
  if (!prefersReducedMotion) requestAnimationFrame(drawAurora);
}

if (prefersReducedMotion) {
  // draw a single static frame
  drawAurora();
  t = 0;
} else {
  drawAurora();
}

// ---------- Scroll reveal ----------
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// ---------- Rail nav + breadcrumb sync ----------
const dots = document.querySelectorAll('.dot');
const breadcrumb = document.getElementById('breadcrumb');
const sectionsWithId = document.querySelectorAll('main > .panel[id]');

function scrollToTarget(target) {
  const el = document.getElementById(target);
  if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
}

dots.forEach(dot => {
  dot.addEventListener('click', () => scrollToTarget(dot.dataset.target));
});

document.querySelectorAll('[data-target]').forEach(el => {
  if (el.classList.contains('dot')) return;
  el.addEventListener('click', (e) => {
    if (el.tagName === 'BUTTON') {
      scrollToTarget(el.dataset.target);
    }
  });
});

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      const index = entry.target.dataset.index;
      const label = entry.target.dataset.label;

      dots.forEach(d => d.classList.toggle('active', d.dataset.target === id));
      if (breadcrumb && index && label) {
        breadcrumb.textContent = `${index} — ${label}`;
      }
    }
  });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

sectionsWithId.forEach(sec => navObserver.observe(sec));

// Also observe the un-id'd "about detail" panel so breadcrumb stays correct mid-section
document.querySelectorAll('main > .panel:not([id])').forEach(sec => navObserver.observe(sec));
