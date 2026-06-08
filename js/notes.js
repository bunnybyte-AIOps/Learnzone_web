// js/notes.js — LearnZone v3 Notes (MongoDB-backed)

// Render danh sách ghi chú
function renderNotes(filter = '') {
  const list = document.getElementById('notesList');
  if (!list) return;

  // Dùng _dbNotes nếu đã load từ DB, không thì dùng biến notes cũ
  const source = (DB.isLoggedIn() && window._dbNotes) ? window._dbNotes : (window.notes || []);
  const filtered = source.filter(n =>
    !filter ||
    (n.title   || '').toLowerCase().includes(filter.toLowerCase()) ||
    (n.content || '').toLowerCase().includes(filter.toLowerCase())
  );

  if (filtered.length === 0) {
    list.innerHTML = `<div class="empty-notes">📭 Chưa có ghi chú nào.<br>Hãy thêm ghi chú đầu tiên!</div>`;
    return;
  }

  list.innerHTML = filtered.map(n => `
    <div class="note-card" id="note-${n._id || n.id}">
      <div class="note-card-top">
        <div>
          <div class="note-card-title">${n.title}</div>
          <span style="font-size:0.72rem;background:var(--surface3);border-radius:6px;padding:2px 8px;color:var(--muted)">${n.tag || 'Chung'}</span>
        </div>
        <button class="note-delete" onclick="deleteNote('${n._id || n.id}')">🗑</button>
      </div>
      <div class="note-card-body">${n.content || ''}</div>
      <div class="note-card-time">${formatNoteDate(n.updatedAt || n.createdAt)}</div>
    </div>`).join('');
}

function formatNoteDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('vi-VN', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' });
}

// Thêm ghi chú mới
async function addNote() {
  const titleEl   = document.getElementById('noteTitle');
  const contentEl = document.getElementById('noteContent');
  const tagEl     = document.getElementById('noteTag');

  const title   = titleEl?.value.trim();
  const content = contentEl?.value.trim();
  const tag     = tagEl?.value || 'Chung';

  if (!title) { showToast('Vui lòng nhập tiêu đề!', '⚠️'); return; }

  try {
    if (DB.isLoggedIn()) {
      const note = await DB.createNote(title, content, tag);
      if (!window._dbNotes) window._dbNotes = [];
      window._dbNotes.unshift(note);
      // Cập nhật XP hiển thị
      if (currentUser) { currentUser.xp += 10; updateNavAuth(); }
    } else {
      // Fallback local (chưa đăng nhập)
      if (!window.notes) window.notes = [];
      window.notes.unshift({
        id: Date.now(),
        title, content, tag,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }

    if (titleEl)   titleEl.value   = '';
    if (contentEl) contentEl.value = '';
    renderNotes();
    showToast('Đã lưu ghi chú!', '📝');
  } catch (err) {
    showToast('Lỗi lưu ghi chú: ' + err.message, '❌');
  }
}

// Xoá ghi chú
async function deleteNote(id) {
  if (!confirm('Xoá ghi chú này?')) return;
  try {
    if (DB.isLoggedIn()) {
      await DB.deleteNote(id);
      if (window._dbNotes) window._dbNotes = window._dbNotes.filter(n => (n._id || n.id) != id);
    } else {
      if (window.notes) window.notes = window.notes.filter(n => (n._id || n.id) != id);
    }
    const card = document.getElementById('note-' + id);
    if (card) { card.style.opacity = '0'; card.style.transform = 'scale(0.95)'; setTimeout(() => renderNotes(), 300); }
    else renderNotes();
    showToast('Đã xoá ghi chú', '🗑️');
  } catch (err) {
    showToast('Lỗi xoá ghi chú: ' + err.message, '❌');
  }
}

// Tìm kiếm ghi chú
function searchNotes() {
  const q = document.getElementById('noteSearch')?.value || '';
  renderNotes(q);
}

// Streak widget (dùng dữ liệu từ currentUser nếu có)
function renderStreak() {
  const streakEl = document.getElementById('streakCount');
  const streak = currentUser?.streak || 0;
  if (streakEl) streakEl.textContent = streak;
}
