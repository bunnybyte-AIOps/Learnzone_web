// js/quiz.js — Quiz logic

function renderQuizCats() {
  const row = document.getElementById('quizCatRow');
  Object.keys(quizBank).forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'quiz-cat-btn' + (cat === activeQuizCat ? ' active' : '');
    const catEmoji={'JavaScript':'🌐','Python':'🐍','HTML/CSS':'🎨','Data & AI':'🤖','Kinh doanh':'💼','Ngoại ngữ':'🌍'};
    btn.textContent = (catEmoji[cat]||'📚') + ' ' + cat;
    btn.onclick = () => {
      activeQuizCat = cat;
      document.querySelectorAll('.quiz-cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      qIndex = 0; qScore = 0;
      document.getElementById('quizResult').className = 'quiz-result';
      document.getElementById('quizBody').style.display = 'block';
      loadQuestion();
    };
    row.appendChild(btn);
  });
}

function loadQuestion() {
  clearInterval(qTimerInterval);
  qTimeLeft = 30;
  const q = quizBank[activeQuizCat][qIndex];
  const total = quizBank[activeQuizCat].length;
  document.getElementById('qLabel').textContent = `Câu ${qIndex+1} / ${total}`;
  document.getElementById('qScoreLabel').textContent = `Điểm: ${qScore}`;
  document.getElementById('qBar').style.width = ((qIndex+1) / total * 100) + '%';
  document.getElementById('qQuestion').textContent = q.q;
  document.getElementById('qFeedback').className = 'quiz-feedback';
  document.getElementById('qNext').className = 'quiz-next';
  answered = false;
  updateTimerDisplay();

  const opts = document.getElementById('qOptions');
  opts.innerHTML = '';
  q.opts.forEach((o, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.innerHTML = `<span class="quiz-option-letter">${String.fromCharCode(65+i)}</span> ${o}`;
    btn.onclick = () => answerQuestion(i, btn);
    opts.appendChild(btn);
  });

  qTimerInterval = setInterval(() => {
    qTimeLeft--;
    updateTimerDisplay();
    if (qTimeLeft <= 0) {
      clearInterval(qTimerInterval);
      if (!answered) {
        answered = true;
        document.querySelectorAll('.quiz-option').forEach(o => o.classList.add('disabled'));
        const allOpts = document.querySelectorAll('.quiz-option');
        allOpts[q.ans].classList.add('correct');
        document.getElementById('qFeedback').textContent = '⏰ Hết giờ! ' + q.explain;
        document.getElementById('qFeedback').className = 'quiz-feedback show bad';
        document.getElementById('qNext').className = 'quiz-next show';
      }
    }
  }, 1000);
}

function updateTimerDisplay() {
  const el = document.getElementById('qTimer');
  el.textContent = `⏱ ${qTimeLeft}s`;
  el.className = 'quiz-timer' + (qTimeLeft <= 10 ? ' urgent' : '');
}

function answerQuestion(idx, btn) {
  if (answered) return;
  answered = true;
  clearInterval(qTimerInterval);
  const q = quizBank[activeQuizCat][qIndex];
  const opts = document.querySelectorAll('.quiz-option');
  opts.forEach(o => o.classList.add('disabled'));
  const fb = document.getElementById('qFeedback');
  if (idx === q.ans) {
    btn.classList.add('correct');
    qScore++;
    fb.textContent = '✅ Chính xác! ' + q.explain;
    fb.className = 'quiz-feedback show good';
  } else {
    btn.classList.add('wrong');
    opts[q.ans].classList.add('correct');
    fb.textContent = '❌ Chưa đúng. ' + q.explain;
    fb.className = 'quiz-feedback show bad';
  }
  document.getElementById('qNext').className = 'quiz-next show';
}

function nextQuestion() {
  qIndex++;
  const total = quizBank[activeQuizCat].length;
  if (qIndex >= total) {
    clearInterval(qTimerInterval);
    document.getElementById('quizBody').style.display = 'none';
    const result = document.getElementById('quizResult');
    result.className = 'quiz-result show';
    document.getElementById('finalScore').textContent = qScore + '/' + total;
    const stars = qScore === total ? '⭐⭐⭐' : qScore >= total * 0.6 ? '⭐⭐' : '⭐';
    document.getElementById('resultStars').textContent = stars;
    const msgs = ['Cố gắng hơn nhé! 💪 Xem lại lý thuyết và thử lại.', 'Khá tốt! Tiếp tục ôn luyện thêm nhé 📚', 'Xuất sắc! Bạn đã nắm vững kiến thức này! 🌟'];
    document.getElementById('finalMsg').textContent = msgs[qScore < total*0.4 ? 0 : qScore < total ? 1 : 2];
    const now = new Date();
    const record = {cat:activeQuizCat, score:`${qScore}/${total}`, time:`${now.getHours()}:${String(now.getMinutes()).padStart(2,'0')} - ${now.getDate()}/${now.getMonth()+1}`, pass: qScore >= total*0.6};
    quizHistory.unshift(record);
    renderQuizHistory();
    if (currentUser) { currentUser.xp += qScore * 20; updateNavAuth(); showToast(`+${qScore*20} XP nhận được!`, '⭐'); }
  } else {
    loadQuestion();
  }
}

function restartQuiz() {
  qIndex = 0; qScore = 0;
  document.getElementById('quizResult').className = 'quiz-result';
  document.getElementById('quizBody').style.display = 'block';
  loadQuestion();
}

function renderQuizHistory() {
  const list = document.getElementById('historyList');
  if (quizHistory.length === 0) { list.innerHTML = `<div style="color:var(--muted);font-size:0.83rem">Chưa có lịch sử làm bài</div>`; return; }
  list.innerHTML = quizHistory.slice(0, 5).map(h => `
    <div class="history-row">
      <span>${h.cat}</span>
      <span style="color:var(--muted)">${h.time}</span>
      <span class="history-score-badge" style="background:${h.pass?'rgba(0,229,176,0.12)':'rgba(255,107,157,0.12)'};color:${h.pass?'var(--accent3)':'var(--accent2)'}">
        ${h.score} ${h.pass?'✓':'✗'}
      </span>
    </div>`).join('');
}
