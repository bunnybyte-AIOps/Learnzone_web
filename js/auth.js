// js/auth.js — Login, register, nav user area

function openLogin() {
  document.getElementById('loginOverlay').classList.add('open');
  document.getElementById('loginEmail').focus();
}
function closeLogin() { document.getElementById('loginOverlay').classList.remove('open'); }

function switchToRegister() {
  document.getElementById('loginForm').style.display = 'none';
  document.getElementById('registerForm').style.display = 'block';
  document.getElementById('authTitle').textContent = 'Đăng ký';
}
function switchToLogin() {
  document.getElementById('loginForm').style.display = 'block';
  document.getElementById('registerForm').style.display = 'none';
  document.getElementById('authTitle').textContent = 'Đăng nhập';
}

document.getElementById('loginOverlay').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeLogin();
});

async function doLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPassword').value;
  const btn = document.getElementById('loginSubmitBtn');

  if (!email || !pass) { showToast('Vui lòng nhập email và mật khẩu!', '⚠️'); return; }
  if (btn) { btn.disabled = true; btn.textContent = 'Đang kiểm tra...'; }

  // Thử đăng nhập qua MongoDB server trước
  if (typeof DB !== 'undefined') {
    try {
      const user = await DB.login(email, pass);
      loginSuccess(user);
      return;
    } catch (err) {
      if (err.message !== 'offline') {
        // Server chạy nhưng sai mật khẩu → thử DEMO_USERS
        const demoUser = DEMO_USERS.find(u => u.email === email && u.password === pass);
        if (demoUser) { loginSuccess(demoUser); return; }
        showToast(err.message || 'Email hoặc mật khẩu không đúng!', '❌');
        if (btn) { btn.disabled = false; btn.textContent = 'Đăng nhập →'; }
        return;
      }
      // Offline → fallback DEMO_USERS
    }
  }

  // Fallback: dùng DEMO_USERS khi offline
  const user = DEMO_USERS.find(u => u.email === email && u.password === pass);
  if (!user) { showToast('Email hoặc mật khẩu không đúng!', '❌'); }
  else { loginSuccess(user); }
  if (btn) { btn.disabled = false; btn.textContent = 'Đăng nhập →'; }
}

async function doRegister() {
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass = document.getElementById('regPassword').value;
  const avatarEl = document.querySelector('input[name="regAvatar"]:checked');
  const avatar = avatarEl ? avatarEl.value : '🎓';
  const btn = document.getElementById('regSubmitBtn');

  if (!name || !email || !pass) { showToast('Vui lòng điền đủ thông tin!', '⚠️'); return; }
  if (pass.length < 6) { showToast('Mật khẩu tối thiểu 6 ký tự!', '⚠️'); return; }
  if (btn) { btn.disabled = true; btn.textContent = 'Đang tạo tài khoản...'; }

  // Thử đăng ký qua MongoDB server
  if (typeof DB !== 'undefined') {
    try {
      const user = await DB.register(name, email, pass, avatar);
      loginSuccess(user);
      return;
    } catch (err) {
      if (err.message !== 'offline') {
        showToast(err.message || 'Đăng ký thất bại!', '❌');
        if (btn) { btn.disabled = false; btn.textContent = 'Tạo tài khoản →'; }
        return;
      }
    }
  }

  // Fallback offline
  const newUser = { email, password: pass, name, avatar, xp: 0 };
  DEMO_USERS.push(newUser);
  loginSuccess(newUser);
  if (btn) { btn.disabled = false; btn.textContent = 'Tạo tài khoản →'; }
}

function loginSuccess(user) {
  currentUser = user;
  closeLogin();

  // Redirect admin users to admin page
  if (user.email === 'admin@learnzone.vn') {
    showToast(`Chào mừng, ${user.name}! 👑`, '👋');
    window.location.href = 'admin.html';
    return;
  }

  updateNavAuth();
  showToast(`Chào mừng, ${user.name}! 🎉`, '👋');
  const pd = document.getElementById('progressDashboard'); if (pd) pd.style.display = 'block';
  const dn = document.getElementById('dashNav'); if (dn) dn.style.display = 'block';
  if (typeof renderProgressDashboard === 'function') renderProgressDashboard();
}

function updateNavAuth() {
  const area = document.getElementById('navAuthArea');
  const focusBtn = document.getElementById('focusModeBtn');
  const clock = document.getElementById('liveClock');

  if (currentUser) {
    // Show logged-in items
    document.body.classList.add('logged-in');
    if (focusBtn) focusBtn.style.display = 'flex';
    if (clock) clock.style.display = 'flex';

    area.innerHTML = `
      <div class="nav-user-wrap">
        <div class="nav-user" onclick="toggleDropdown()">
          <div class="nav-avatar">${currentUser.avatar}</div>
          <span class="nav-username">${currentUser.name.split(' ').slice(-1)[0]}</span>
          <span style="color:var(--muted);font-size:0.75rem">▾</span>
        </div>
        <div class="user-dropdown" id="userDropdown">
          <div class="dd-header">
            <div class="dd-name">${currentUser.name}</div>
            <div class="dd-email">${currentUser.email}</div>
          </div>
          <button class="dd-item" onclick="scrollTo('courses');closeDropdown()">📚 Khoá học của tôi</button>
          <button class="dd-item" onclick="scrollTo('notes');closeDropdown()">📝 Ghi chú</button>
          <button class="dd-item" onclick="scrollTo('ranking');closeDropdown()">🏆 Xếp hạng</button>
          <button class="dd-item danger" onclick="doLogout()">🚪 Đăng xuất</button>
        </div>
      </div>`;
    document.getElementById('navXP').style.display = 'flex';
    document.getElementById('navXPval').textContent = currentUser.xp.toLocaleString() + ' XP';
    document.getElementById('xpFillMini').style.width = Math.min(100, (currentUser.xp % 1000) / 10) + '%';
  } else {
    // Hide logged-in items
    document.body.classList.remove('logged-in');
    if (focusBtn) focusBtn.style.display = 'none';
    if (clock) clock.style.display = 'none';

    area.innerHTML = `<button class="nav-login-btn" onclick="openLogin()">Đăng nhập</button>`;
    document.getElementById('navXP').style.display = 'none';
  }
}

function toggleDropdown() {
  document.getElementById('userDropdown').classList.toggle('open');
}
function closeDropdown() {
  const dd = document.getElementById('userDropdown');
  if (dd) dd.classList.remove('open');
}
document.addEventListener('click', e => {
  if (!e.target.closest('.nav-user-wrap')) closeDropdown();
});

function doLogout() {
  currentUser = null;
  closeDropdown();
  updateNavAuth();
  showToast('Đã đăng xuất!', '👋');
  const pd = document.getElementById('progressDashboard'); if (pd) pd.style.display = 'none';
  const dn = document.getElementById('dashNav'); if (dn) dn.style.display = 'none';
}
