// js/main.js — LearnZone v3 App Init (với MongoDB)

document.addEventListener('DOMContentLoaded', async () => {
  // Render static UI trước
  renderCourses();
  renderFeatures();
  renderQuizCats();
  loadQuestion();
  renderNotes();
  renderStreak();
  renderLeaderboard();
  heroObs.observe(document.querySelector('.hero'));

  // Init extra features
  if (typeof initAdvancedSearch   === 'function') initAdvancedSearch();
  if (typeof initScrollTop        === 'function') initScrollTop();
  if (typeof initKeyboardShortcuts=== 'function') initKeyboardShortcuts();
  if (typeof initAuthModal        === 'function') initAuthModal();

  // Khởi tạo auth — kiểm tra session cũ, load dữ liệu từ DB
  await initAuth();

  // Load leaderboard từ DB (ngay cả khi chưa đăng nhập)
  try {
    const lb = await DB.getLeaderboard();
    if (lb && lb.length) renderLeaderboardFromDB(lb);
  } catch { /* dùng dữ liệu mẫu sẵn */ }
});
