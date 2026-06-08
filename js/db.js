// js/db.js — LearnZone v3 Database Client
// Kết nối frontend với MongoDB backend qua REST API

const DB = (() => {
  // ── Cấu hình ──────────────────────────────────────────────────────
  const API = window.API_URL || 'http://localhost:3000';
  let _token = localStorage.getItem('lz_token') || null;
  let _user  = JSON.parse(localStorage.getItem('lz_user') || 'null');

  // ── Helper gọi API ─────────────────────────────────────────────────
  async function call(method, path, body) {
    const opts = {
      method,
      headers: { 'Content-Type': 'application/json' },
    };
    if (_token) opts.headers['Authorization'] = 'Bearer ' + _token;
    if (body)   opts.body = JSON.stringify(body);

    try {
      const res  = await fetch(API + path, opts);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Lỗi server');
      return data;
    } catch (err) {
      // Nếu mất kết nối backend → dùng localStorage fallback
      if (err.message === 'Failed to fetch') {
        console.warn('[DB] Backend offline — dùng localStorage fallback');
        throw new Error('offline');
      }
      throw err;
    }
  }

  // ── Lưu token & user vào localStorage ────────────────────────────
  function saveSession(token, user) {
    _token = token;
    _user  = user;
    localStorage.setItem('lz_token', token);
    localStorage.setItem('lz_user', JSON.stringify(user));
  }

  function clearSession() {
    _token = null;
    _user  = null;
    localStorage.removeItem('lz_token');
    localStorage.removeItem('lz_user');
  }

  // ════════════════════════════════════════════════════════════════
  // AUTH
  // ════════════════════════════════════════════════════════════════
  async function register(name, email, password, avatar) {
    const data = await call('POST', '/api/auth/register', { name, email, password, avatar });
    saveSession(data.token, data.user);
    return data.user;
  }

  async function login(email, password) {
    const data = await call('POST', '/api/auth/login', { email, password });
    saveSession(data.token, data.user);
    return data.user;
  }

  async function logout() {
    clearSession();
  }

  async function getMe() {
    if (!_token) return null;
    try {
      const data = await call('GET', '/api/auth/me');
      _user = data.user;
      localStorage.setItem('lz_user', JSON.stringify(_user));
      return data.user;
    } catch { return null; }
  }

  function getCurrentUser() { return _user; }
  function getToken()       { return _token; }
  function isLoggedIn()     { return !!_token; }

  // ════════════════════════════════════════════════════════════════
  // ENROLLMENTS
  // ════════════════════════════════════════════════════════════════
  async function getEnrollments() {
    try {
      const data = await call('GET', '/api/enrollments');
      return data.enrollments || [];
    } catch (err) {
      if (err.message === 'offline') return _getLocalEnrollments();
      return [];
    }
  }

  async function toggleEnrollment(courseIdx, courseName) {
    try {
      const data = await call('POST', `/api/enrollments/${courseIdx}`, { courseName });
      return data;
    } catch (err) {
      if (err.message === 'offline') return _toggleLocalEnrollment(courseIdx);
      throw err;
    }
  }

  async function updateProgress(courseIdx, progress) {
    try {
      const data = await call('PATCH', `/api/enrollments/${courseIdx}/progress`, { progress });
      return data;
    } catch (err) {
      if (err.message === 'offline') { _updateLocalProgress(courseIdx, progress); return {}; }
      throw err;
    }
  }

  // ════════════════════════════════════════════════════════════════
  // NOTES
  // ════════════════════════════════════════════════════════════════
  async function getNotes() {
    try {
      const data = await call('GET', '/api/notes');
      return data.notes || [];
    } catch (err) {
      if (err.message === 'offline') return _getLocalNotes();
      return [];
    }
  }

  async function createNote(title, content, tag) {
    try {
      const data = await call('POST', '/api/notes', { title, content, tag });
      // Đồng bộ lên XP
      if (_user) { _user.xp += 10; localStorage.setItem('lz_user', JSON.stringify(_user)); }
      return data.note;
    } catch (err) {
      if (err.message === 'offline') return _createLocalNote(title, content, tag);
      throw err;
    }
  }

  async function updateNote(id, title, content, tag) {
    try {
      const data = await call('PATCH', `/api/notes/${id}`, { title, content, tag });
      return data.note;
    } catch (err) {
      if (err.message === 'offline') return _updateLocalNote(id, title, content, tag);
      throw err;
    }
  }

  async function deleteNote(id) {
    try {
      await call('DELETE', `/api/notes/${id}`);
      return true;
    } catch (err) {
      if (err.message === 'offline') { _deleteLocalNote(id); return true; }
      throw err;
    }
  }

  // ════════════════════════════════════════════════════════════════
  // LEADERBOARD
  // ════════════════════════════════════════════════════════════════
  async function getLeaderboard() {
    try {
      const data = await call('GET', '/api/leaderboard');
      return data.leaderboard || [];
    } catch { return []; }
  }

  // ════════════════════════════════════════════════════════════════
  // LOCALSTORAGE FALLBACK (khi offline)
  // ════════════════════════════════════════════════════════════════
  function _getLocalEnrollments() {
    return JSON.parse(localStorage.getItem('lz_enrollments') || '[]');
  }
  function _toggleLocalEnrollment(courseIdx) {
    const list = _getLocalEnrollments();
    const idx  = list.findIndex(e => e.courseIdx === courseIdx);
    if (idx >= 0) { list[idx].enrolled = !list[idx].enrolled; }
    else { list.push({ courseIdx, enrolled: true, progress: 0 }); }
    localStorage.setItem('lz_enrollments', JSON.stringify(list));
    return { enrolled: idx >= 0 ? list[idx].enrolled : true };
  }
  function _updateLocalProgress(courseIdx, progress) {
    const list = _getLocalEnrollments();
    const item = list.find(e => e.courseIdx === courseIdx);
    if (item) { item.progress = progress; localStorage.setItem('lz_enrollments', JSON.stringify(list)); }
  }
  function _getLocalNotes() {
    return JSON.parse(localStorage.getItem('lz_notes') || '[]');
  }
  function _createLocalNote(title, content, tag) {
    const notes = _getLocalNotes();
    const note  = { _id: 'local_' + Date.now(), title, content, tag, createdAt: new Date().toISOString() };
    notes.unshift(note);
    localStorage.setItem('lz_notes', JSON.stringify(notes));
    return note;
  }
  function _updateLocalNote(id, title, content, tag) {
    const notes = _getLocalNotes();
    const note  = notes.find(n => n._id === id);
    if (note) { note.title = title; note.content = content; note.tag = tag; }
    localStorage.setItem('lz_notes', JSON.stringify(notes));
    return note;
  }
  function _deleteLocalNote(id) {
    const notes = _getLocalNotes().filter(n => n._id !== id);
    localStorage.setItem('lz_notes', JSON.stringify(notes));
  }

  // ── Public API ────────────────────────────────────────────────────
  return {
    // Auth
    register, login, logout, getMe, getCurrentUser, getToken, isLoggedIn,
    // Enrollments
    getEnrollments, toggleEnrollment, updateProgress,
    // Notes
    getNotes, createNote, updateNote, deleteNote,
    // Leaderboard
    getLeaderboard,
    // Config
    get apiUrl() { return API; },
  };
})();
