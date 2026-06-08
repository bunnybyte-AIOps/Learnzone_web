// js/ui.js — Toast, scroll helpers, reveal animation, hero counter

// ── Toast ──
function showToast(msg, emoji='✅') {
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.innerHTML = `<span style="font-size:1.1rem">${emoji}</span> ${msg}`;
  document.getElementById('toast').appendChild(el);
  setTimeout(() => { el.classList.add('toast-out'); setTimeout(() => el.remove(), 300); }, 3000);
}

// ── Scroll ──
function goTo(id) {
  document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
}
function scrollToTop() { window.scrollTo({top:0,behavior:'smooth'}); }

// ── Game Center ──
function showGameCenter() {
  const externalGamePage = 'learnzone_game_center.html';
  // Nếu trang hiện tại không phải Game Center riêng, chuyển tới trang đó.
  if (!window.location.pathname.endsWith(externalGamePage)) {
    window.location.href = externalGamePage;
    return;
  }
  const pageRoot = document.getElementById('pageRoot');
  if (pageRoot) pageRoot.style.display = 'none';
  const gameCenter = document.getElementById('game-center-section');
  if (gameCenter) gameCenter.style.display = 'block';
  if (typeof updateUI === 'function') updateUI();
  if (typeof updateBunnyUI === 'function') updateBunnyUI();
  if (typeof goHome === 'function') goHome();
  window.scrollTo({top:0,behavior:'smooth'});
}
function showMainPage() {
  const pageRoot = document.getElementById('pageRoot');
  if (pageRoot) pageRoot.style.display = '';
  const gameCenter = document.getElementById('game-center-section');
  if (gameCenter) gameCenter.style.display = 'none';
  window.scrollTo({top:0,behavior:'smooth'});
}

// ── Reveal IntersectionObserver ──
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      e.target.querySelectorAll('.progress-fill').forEach(bar => {
        bar.style.width = bar.dataset.width;
      });
    }
  });
}, {threshold: 0.1});

// ── Hero counter animation ──
function animateCounter(el, target, suffix='') {
  let v = 0; const step = target / 55;
  const t = setInterval(() => {
    v += step;
    if (v >= target) { el.textContent = target.toLocaleString() + suffix; clearInterval(t); }
    else el.textContent = Math.floor(v).toLocaleString() + suffix;
  }, 22);
}

const heroObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    animateCounter(document.getElementById('s1'), 1200, '+');
    animateCounter(document.getElementById('s2'), 85000, '+');
    animateCounter(document.getElementById('s3'), 340, '+');
    animateCounter(document.getElementById('s4'), 42000, '+');
    heroObs.disconnect();
  }
});

heroObs.observe(document.querySelector('.hero'));

