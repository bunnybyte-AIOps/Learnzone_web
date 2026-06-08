// js/focus.js — Focus Mode (Pomodoro Timer)

let focusInterval = null;
let focusRunning = false;
let focusTotalSec = 25 * 60;
let focusRemainSec = 25 * 60;
let focusSessions = 0;
let focusTotalMins = 0;
let focusTotalXP = 0;
let focusSoundOn = true;
let focusIsBreak = false;

function openFocusMode() {
  document.getElementById('focusOverlay').classList.add('open');
  updateFocusDisplay();
  updateFocusRing();
}

function closeFocusMode() {
  document.getElementById('focusOverlay').classList.remove('open');
  document.getElementById('focusDone').classList.remove('show');
}

function setFocusDur(mins) {
  if (focusRunning) return;
  if (mins === 'custom') return setFocusCustom();
  focusTotalSec = mins * 60;
  focusRemainSec = mins * 60;
  document.querySelectorAll('.focus-dur-pill').forEach(b => {
    b.classList.toggle('active', b.dataset.min == mins);
  });
  updateFocusDisplay();
  updateFocusRing();
}

function setFocusCustom() {
  if (focusRunning) return;
  const v = parseInt(prompt('Nhập số phút (1–120):'));
  if (!v || v < 1 || v > 120) { showToast('Nhập số phút hợp lệ (1–120)!', '⚠️'); return; }
  document.querySelectorAll('.focus-dur-pill').forEach(b => b.classList.remove('active'));
  document.querySelector('.focus-dur-pill[data-min="custom"]').classList.add('active');
  document.querySelector('.focus-dur-pill[data-min="custom"]').textContent = `⚙️ ${v} phút`;
  focusTotalSec = v * 60;
  focusRemainSec = v * 60;
  updateFocusDisplay();
  updateFocusRing();
}

function toggleFocus() {
  focusRunning ? pauseFocus() : startFocus();
}

function startFocus() {
  focusRunning = true;
  document.getElementById('focusMainBtn').textContent = '⏸ Tạm dừng';
  document.getElementById('focusPhaseLabel').textContent = focusIsBreak ? 'Đang nghỉ ngơi' : 'Đang tập trung';

  focusInterval = setInterval(() => {
    focusRemainSec--;
    updateFocusDisplay();
    updateFocusRing();
    if (focusRemainSec <= 0) {
      clearInterval(focusInterval);
      focusRunning = false;
      onFocusDone();
    }
  }, 1000);
}

function pauseFocus() {
  clearInterval(focusInterval);
  focusRunning = false;
  document.getElementById('focusMainBtn').textContent = '▶ Tiếp tục';
  document.getElementById('focusPhaseLabel').textContent = 'Đã tạm dừng';
}

function resetFocus() {
  clearInterval(focusInterval);
  focusRunning = false; focusIsBreak = false;
  focusRemainSec = focusTotalSec;
  document.getElementById('focusMainBtn').textContent = '▶ Bắt đầu';
  document.getElementById('focusPhaseLabel').textContent = 'Sẵn sàng';
  document.getElementById('focusTimerBig').classList.remove('urgent');
  updateFocusDisplay();
  updateFocusRing();
}

function skipFocusBreak() {
  if (!focusIsBreak) return;
  clearInterval(focusInterval);
  focusRunning = false; focusIsBreak = false;
  focusRemainSec = focusTotalSec;
  document.getElementById('focusMainBtn').textContent = '▶ Bắt đầu';
  document.getElementById('focusPhaseLabel').textContent = 'Sẵn sàng';
  updateFocusDisplay(); updateFocusRing();
}

function onFocusDone() {
  if (!focusIsBreak) {
    focusSessions++;
    const minsEarned = Math.floor(focusTotalSec / 60);
    focusTotalMins += minsEarned;
    const xp = minsEarned * 8;
    focusTotalXP += xp;
    if (currentUser) { currentUser.xp += xp; updateNavAuth(); }

    document.getElementById('focusStatSessions').textContent = focusSessions;
    document.getElementById('focusStatMins').textContent = focusTotalMins;
    document.getElementById('focusStatXP').textContent = focusTotalXP;

    const task = document.getElementById('focusTaskInp').value.trim();
    document.getElementById('focusDoneSub').innerHTML =
      `${task ? `<strong>${task}</strong><br>` : ''}Bạn đã tập trung được <strong>${minsEarned} phút</strong>! 🔥<br>+${xp} XP · Nghỉ ngơi 5 phút rồi tiếp tục nhé!`;
    document.getElementById('focusDone').classList.add('show');
    if (focusSoundOn) playDoneChime();
    showToast(`Hoàn thành ${minsEarned} phút tập trung! +${xp} XP 🎯`, '🏆');
  } else {
    focusIsBreak = false;
    focusRemainSec = focusTotalSec;
    document.getElementById('focusPhaseLabel').textContent = 'Sẵn sàng';
    document.getElementById('focusMainBtn').textContent = '▶ Bắt đầu';
    updateFocusDisplay(); updateFocusRing();
    showToast('Hết giờ nghỉ! Sẵn sàng phiên mới?', '⏰');
  }
}

function startNewFocusSession() {
  document.getElementById('focusDone').classList.remove('show');
  focusIsBreak = true;
  focusRemainSec = 5 * 60;
  focusTotalSec = 5 * 60;
  document.getElementById('focusMainBtn').textContent = '▶ Bắt đầu nghỉ';
  document.getElementById('focusPhaseLabel').textContent = 'Nghỉ ngơi 5 phút';
  updateFocusDisplay(); updateFocusRing();
}

function updateFocusDisplay() {
  const m = Math.floor(focusRemainSec / 60);
  const s = focusRemainSec % 60;
  document.getElementById('focusTimerBig').textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  document.getElementById('focusTimerBig').classList.toggle('urgent', focusRemainSec <= 60 && focusRunning);
}

function updateFocusRing() {
  const ring = document.getElementById('focusRingProg');
  if (!ring) return;
  const r = 100, circ = 2 * Math.PI * r;
  const prog = focusRemainSec / focusTotalSec;
  ring.style.strokeDasharray = circ;
  ring.style.strokeDashoffset = circ * (1 - prog);
}

function toggleFocusSound() {
  focusSoundOn = !focusSoundOn;
  document.getElementById('focusSoundBtn').textContent = focusSoundOn ? '🔔 Bật âm thanh' : '🔕 Tắt âm thanh';
}

function playDoneChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [[523,0],[659,.15],[784,.3],[1047,.45]].forEach(([f, d]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.frequency.value = f; o.type = 'sine';
      g.gain.setValueAtTime(0, ctx.currentTime + d);
      g.gain.linearRampToValueAtTime(0.22, ctx.currentTime + d + 0.06);
      g.gain.linearRampToValueAtTime(0, ctx.currentTime + d + 0.45);
      o.start(ctx.currentTime + d); o.stop(ctx.currentTime + d + 0.5);
    });
  } catch(e) {}
}

// Escape key → đóng focus mode
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.getElementById('focusOverlay').classList.contains('open')) {
    closeFocusMode();
  }
});
