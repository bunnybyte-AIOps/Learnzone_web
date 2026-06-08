// js/leaderboard.js — Leaderboard render + live updates

function renderLeaderboard() {
  const lb = document.getElementById('leaderboard');
  lb.innerHTML = '';
  const data = lbData[activeLbTab];
  data.forEach((r, i) => {
    const row = document.createElement('div');
    row.className = 'lb-row reveal';
    row.style.transitionDelay = i * 0.06 + 's';
    const rankClass = ['r1','r2','r3'][r.rank-1] || '';
    row.innerHTML = `
      <div class="lb-rank ${rankClass}">${r.rank <= 3 ? ['🥇','🥈','🥉'][r.rank-1] : r.rank}</div>
      <div class="lb-avatar" style="background:rgba(108,99,255,0.12)">${r.avatar}</div>
      <div class="lb-info">
        <div class="lb-name">${r.name}</div>
        <div class="lb-sub">${r.sub}</div>
      </div>
      <div style="text-align:right">
        <div class="lb-xp">${r.xp.toLocaleString()} XP</div>
        <div class="lb-streak">${r.streak}</div>
      </div>`;
    lb.appendChild(row);
  });
  setTimeout(() => document.querySelectorAll('.lb-row').forEach(el => revealObserver.observe(el)), 50);
}

function setLbTab(tab, btn) {
  activeLbTab = tab;
  document.querySelectorAll('.lb-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderLeaderboard();
}

function addToLeaderboard() {
  const name = document.getElementById('lbName').value.trim();
  const xp = parseInt(document.getElementById('lbScore').value) || 0;
  if (!name) { showToast('Vui lòng nhập tên!', '⚠️'); return; }
  if (xp < 0 || xp > 9999) { showToast('XP phải từ 0 đến 9999!', '⚠️'); return; }
  const avatars = ['🦊','🐸','🐼','🦄','🐯','🦁','🐉','🌟','🚀','💎'];
  const newEntry = {
    rank: 0, avatar: avatars[Math.floor(Math.random() * avatars.length)],
    name, sub: '0 bài hoàn thành', xp, streak: '🔥 1 ngày'
  };
  lbData[activeLbTab].push(newEntry);
  lbData[activeLbTab].sort((a, b) => b.xp - a.xp);
  lbData[activeLbTab].forEach((r, i) => r.rank = i + 1);
  renderLeaderboard();
  document.getElementById('lbName').value = '';
  document.getElementById('lbScore').value = '';
  showToast(`${name} đã vào bảng xếp hạng!`, '🏆');
}

// Simulate live leaderboard updates
setInterval(() => {
  const data = lbData[activeLbTab];
  if (data.length > 0) {
    const idx = Math.floor(Math.random() * data.length);
    data[idx].xp += Math.floor(Math.random() * 50) + 10;
    data.sort((a, b) => b.xp - a.xp);
    data.forEach((r, i) => r.rank = i + 1);
    renderLeaderboard();
  }
}, 8000);
