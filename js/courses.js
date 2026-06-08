// js/courses.js — Courses render, filter, enroll, course modal

function renderCourses() {
  const grid = document.getElementById('coursesGrid');
  grid.innerHTML = '';
  const search = document.getElementById('courseSearch').value.toLowerCase();
  let count = 0;
  courses.forEach((c, i) => {
    const matchFilter = activeFilter === 'Tất cả' || c.tag === activeFilter;
    const matchSearch = c.name.toLowerCase().includes(search) || c.desc.toLowerCase().includes(search) || c.tag.toLowerCase().includes(search);
    if (!matchFilter || !matchSearch) return;
    count++;
    const card = document.createElement('div');
    card.className = 'course-card reveal';
    card.style.transitionDelay = (count - 1) * 0.06 + 's';
    const enrolled = enrolledCourses.has(i);
    const saved = savedCourses.has(i);
    card.innerHTML = `
      <div class="course-thumb" style="background:${c.color}18">
        <span style="font-size:3.5rem;filter:drop-shadow(0 4px 14px ${c.color}88)">${c.emoji}</span>
        <div class="course-thumb-overlay">
          <div class="course-play-btn" onclick="openCourseModal(${i})">▶</div>
        </div>
      </div>
      <div class="course-body">
        <div class="course-top-row">
          <div class="course-tag" style="color:${c.color}">${c.tag}</div>
          <button class="course-bookmark ${saved?'saved':''}" onclick="toggleSave(event,${i})">${saved?'🔖':'🏷️'}</button>
        </div>
        <div class="course-name">${c.name}</div>
        <div class="course-desc">${c.desc}</div>
        <div class="course-meta">
          <span class="course-rating">★ ${c.rating} · ${(c.students/1000).toFixed(1)}k học viên</span>
          <span class="level-badge" style="background:${c.color}18;color:${c.color}">${c.level}</span>
        </div>
        <div class="progress-row">
          <div class="progress-bar"><div class="progress-fill" style="width:0%" data-width="${c.progress}%"></div></div>
          <span class="progress-pct">${c.progress}%</span>
        </div>
        <button class="course-enroll-btn ${enrolled?'enrolled':''}" onclick="toggleEnroll(event,${i})">
          ${enrolled ? '✓ Đã đăng ký học' : '+ Đăng ký học'}
        </button>
      </div>`;
    card.querySelector('.course-thumb-overlay').style.pointerEvents = 'none';
    card.addEventListener('click', (e) => {
      if (e.target.closest('.course-bookmark') || e.target.closest('.course-enroll-btn')) return;
      openCourseModal(i);
    });
    card.querySelector('.course-play-btn').style.pointerEvents = 'all';
    grid.appendChild(card);
  });
  if (count === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px;color:var(--muted)">😕 Không tìm thấy khoá học phù hợp</div>`;
  }
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }, 50);
  updateSavedCount();
}

function setFilter(f, btn) {
  activeFilter = f;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCourses();
}
function filterCourses() { renderCourses(); }

function toggleSave(e, i) {
  e.stopPropagation();
  if (savedCourses.has(i)) { savedCourses.delete(i); showToast('Đã bỏ lưu khoá học', '🏷️'); }
  else { savedCourses.add(i); showToast('Đã lưu khoá học!', '🔖'); }
  renderCourses();
}

function toggleEnroll(e, i) {
  e.stopPropagation();
  if (!currentUser) { openLogin(); showToast('Vui lòng đăng nhập để đăng ký!', '⚠️'); return; }
  if (enrolledCourses.has(i)) { enrolledCourses.delete(i); showToast('Đã huỷ đăng ký', '❌'); }
  else { enrolledCourses.add(i); showToast(`Đã đăng ký: ${courses[i].name}`, '🎉'); if (currentUser) currentUser.xp += 50; updateNavAuth(); }
  renderCourses();
}

function updateSavedCount() {
  const el = document.getElementById('savedCount');
  if (savedCourses.size > 0) { el.style.display = 'block'; document.getElementById('savedNum').textContent = savedCourses.size; }
  else el.style.display = 'none';
}

// ── Course modal ──
function openCourseModal(i) {
  currentCourseIdx = i;
  const c = courses[i];
  document.getElementById('cdTitle').textContent = c.name;
  const thumb = document.getElementById('cdThumb');
  thumb.style.background = c.color + '20';
  thumb.innerHTML = `<span style="font-size:5rem;filter:drop-shadow(0 8px 20px ${c.color}aa)">${c.emoji}</span>`;
  switchTab('overview');
  document.getElementById('courseOverlay').classList.add('open');
}
function closeCourseModal() { document.getElementById('courseOverlay').classList.remove('open'); }

document.getElementById('courseOverlay').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeCourseModal();
});

function switchTab(tab) {
  const allTabs = ['overview','syllabus','videos','quiz','certificate','reviews'];
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });
  allTabs.forEach(id => { const el=document.getElementById('tab_'+id); if(el) el.style.display='none'; });
  const c = courses[currentCourseIdx];
  const el = document.getElementById('tab_' + tab);
  if (!el) return;
  el.style.display = 'block';

  if (tab === 'overview') {
    el.innerHTML = `
      <p style="color:var(--muted);line-height:1.7;margin-bottom:20px">${c.overview}</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
        <div style="background:var(--surface2);border-radius:12px;padding:14px 16px"><div style="font-size:0.75rem;color:var(--muted);margin-bottom:4px;text-transform:uppercase;letter-spacing:1px">Bài học</div><div style="font-weight:700;font-size:1.1rem">${c.lessons} bài</div></div>
        <div style="background:var(--surface2);border-radius:12px;padding:14px 16px"><div style="font-size:0.75rem;color:var(--muted);margin-bottom:4px;text-transform:uppercase;letter-spacing:1px">Học viên</div><div style="font-weight:700;font-size:1.1rem">${c.students.toLocaleString()}</div></div>
        <div style="background:var(--surface2);border-radius:12px;padding:14px 16px"><div style="font-size:0.75rem;color:var(--muted);margin-bottom:4px;text-transform:uppercase;letter-spacing:1px">Đánh giá</div><div style="font-weight:700;font-size:1.1rem;color:var(--gold)">★ ${c.rating}/5</div></div>
        <div style="background:var(--surface2);border-radius:12px;padding:14px 16px"><div style="font-size:0.75rem;color:var(--muted);margin-bottom:4px;text-transform:uppercase;letter-spacing:1px">Thời lượng</div><div style="font-weight:700;font-size:1.1rem">${c.duration||c.lessons+' bài'}</div></div>
        <div style="background:var(--surface2);border-radius:12px;padding:14px 16px"><div style="font-size:0.75rem;color:var(--muted);margin-bottom:4px;text-transform:uppercase;letter-spacing:1px">Giảng viên</div><div style="font-weight:700;font-size:0.95rem">${c.instructor||'LearnZone'}</div></div>
        <div style="background:var(--surface2);border-radius:12px;padding:14px 16px"><div style="font-size:0.75rem;color:var(--muted);margin-bottom:4px;text-transform:uppercase;letter-spacing:1px">Học phí</div><div style="font-weight:700;font-size:0.95rem;color:var(--accent3)">${c.price||'Miễn phí'}</div></div>
      </div>
      <button class="form-btn" onclick="toggleEnroll(event,${currentCourseIdx});closeCourseModal()">
        ${enrolledCourses.has(currentCourseIdx)?'✓ Đã đăng ký học':'+ Đăng ký khoá học này'}
      </button>`;

  } else if (tab === 'syllabus') {
    el.innerHTML = c.syllabus.map((s,i) => {
      const isFree = typeof s==='object' ? s.free : i<3;
      const title  = typeof s==='object' ? s.title : s;
      const cnt    = typeof s==='object' ? s.lessons : null;
      return `<div class="syllabus-item">
        <div class="syllabus-icon">${isFree?'▶':'🔒'}</div>
        <span class="syllabus-name">Chương ${i+1}: ${title}</span>
        ${cnt?`<span class="syllabus-dur">${cnt} bài</span>`:`<span class="syllabus-dur">${10+i*3} phút</span>`}
        <span class="syllabus-lock">${isFree?'<span style="color:var(--accent3);font-size:0.74rem;font-weight:700">FREE</span>':'🔒'}</span>
      </div>`;
    }).join('');

  } else if (tab === 'videos') {
    if (c.videos && c.videos.length) {
      el.innerHTML = `<div style="display:flex;flex-direction:column;gap:12px">` +
        c.videos.map((v,i) => `
        <div style="background:var(--surface2);border-radius:14px;padding:14px 16px;display:flex;align-items:center;gap:14px;cursor:pointer;transition:background .2s"
             onmouseover="this.style.background='var(--surface3)'" onmouseout="this.style.background='var(--surface2)'"
             onclick="openVideo('${v.yt}','${(v.title||'').replace(/'/g,'&#39;')}')">
          <div style="width:52px;height:38px;background:#ff0000;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 4px 12px rgba(255,0,0,.3)">
            <span style="color:#fff;font-size:1.1rem">▶</span>
          </div>
          <div style="flex:1">
            <div style="font-weight:600;font-size:0.88rem;margin-bottom:3px">${v.title}</div>
            <div style="font-size:0.76rem;color:var(--muted)">⏱ ${v.dur||'—'} · Bài ${i+1}</div>
          </div>
          ${i<2?'<span style="font-size:0.7rem;background:var(--accent3);color:#000;border-radius:6px;padding:2px 8px;font-weight:800;flex-shrink:0">FREE</span>':'<span style="font-size:0.85rem;color:var(--muted)">🔒</span>'}
        </div>`).join('') +
        `</div><div style="text-align:center;margin-top:16px;font-size:0.8rem;color:var(--muted)">🔒 Đăng ký khoá học để xem toàn bộ ${c.lessons} bài giảng</div>`;
    } else {
      el.innerHTML = `<div style="text-align:center;padding:40px;color:var(--muted)">🎥 Video bài giảng sắp ra mắt!</div>`;
    }

  } else if (tab === 'quiz') {
    if (c.quiz && c.quiz.length) {
      window._cq = {qIdx:0, score:0};
      const renderQ = () => {
        const q = c.quiz[window._cq.qIdx];
        el.innerHTML = `
          <div style="background:var(--surface2);border-radius:16px;padding:20px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
              <span style="font-size:0.78rem;color:var(--muted);font-weight:700">CÂU ${window._cq.qIdx+1}/${c.quiz.length}</span>
              <span style="font-size:0.78rem;color:var(--gold);font-weight:700">Điểm: ${window._cq.score}</span>
            </div>
            <div style="width:100%;height:4px;background:var(--surface3);border-radius:100px;margin-bottom:16px;overflow:hidden">
              <div style="width:${(window._cq.qIdx/c.quiz.length)*100}%;height:100%;background:linear-gradient(90deg,var(--accent),var(--accent2));border-radius:100px"></div>
            </div>
            <div style="font-weight:700;font-size:0.97rem;margin-bottom:18px;line-height:1.5">${q.q}</div>
            <div style="display:flex;flex-direction:column;gap:10px" id="cqOpts">
              ${q.opts.map((o,i)=>`<button onclick="checkCourseQ(${i})" style="background:var(--surface3);border:2px solid var(--border);border-radius:12px;padding:12px 16px;text-align:left;color:var(--text);font-family:var(--font);font-size:0.88rem;cursor:pointer;transition:all .2s;width:100%">${String.fromCharCode(65+i)}. ${o}</button>`).join('')}
            </div>
            <div id="cqFeedback" style="margin-top:14px;display:none"></div>
            <button id="cqNext" onclick="nextCourseQ()" style="display:none;margin-top:14px;background:var(--accent);color:#fff;border:none;border-radius:10px;padding:10px 24px;font-weight:700;cursor:pointer;font-family:var(--font)">
              ${window._cq.qIdx<c.quiz.length-1?'Câu tiếp theo →':'🏁 Xem kết quả'}
            </button>
          </div>`;
      };
      window.checkCourseQ = (chosen) => {
        const q = c.quiz[window._cq.qIdx];
        const btns = document.querySelectorAll('#cqOpts button');
        btns.forEach((b,bi)=>{ b.disabled=true; b.style.cursor='default';
          if(bi===q.ans) b.style.background='rgba(0,229,176,0.15)',b.style.borderColor='#00e5b0';
          else if(bi===chosen) b.style.background='rgba(255,80,80,0.15)',b.style.borderColor='#ff5555';
        });
        if(chosen===q.ans) window._cq.score++;
        const fb=document.getElementById('cqFeedback'); fb.style.display='block';
        fb.innerHTML=`<div style="background:${chosen===q.ans?'rgba(0,229,176,0.08)':'rgba(255,80,80,0.08)'};border-radius:10px;padding:12px 14px;font-size:0.84rem;color:var(--muted);line-height:1.65">${chosen===q.ans?'✅ Đúng rồi!':'❌ Chưa đúng.'} ${q.explain}</div>`;
        document.getElementById('cqNext').style.display='inline-block';
        document.getElementById('cqNext').textContent = window._cq.qIdx<c.quiz.length-1?'Câu tiếp theo →':'🏁 Xem kết quả';
      };
      window.nextCourseQ = () => {
        window._cq.qIdx++;
        if(window._cq.qIdx>=c.quiz.length){
          const pct=Math.round(window._cq.score/c.quiz.length*100);
          const stars=pct>=80?'⭐⭐⭐':pct>=60?'⭐⭐':'⭐';
          el.innerHTML=`<div style="text-align:center;padding:30px 20px">
            <div style="font-size:3rem;margin-bottom:10px">${pct>=80?'🎉':pct>=60?'😊':'😅'}</div>
            <div style="font-size:2.2rem;font-weight:800;color:var(--accent);margin-bottom:4px">${window._cq.score}/${c.quiz.length}</div>
            <div style="font-size:1.2rem;margin-bottom:8px">${stars}</div>
            <div style="color:var(--muted);font-size:0.88rem;margin-bottom:20px">${pct>=80?'Xuất sắc! Bạn nắm vững kiến thức khoá học này.':pct>=60?'Tốt! Hãy ôn lại các câu sai nhé.':'Hãy học thêm và thử lại!'}</div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <button onclick="window._cq={qIdx:0,score:0};switchTab('quiz')" style="background:var(--accent);color:#fff;border:none;border-radius:10px;padding:10px 20px;font-weight:700;cursor:pointer;font-family:var(--font)">🔄 Làm lại</button>
              ${pct>=80&&enrolledCourses.has(currentCourseIdx)?`<button onclick="openCertificate(currentCourseIdx)" style="background:linear-gradient(135deg,var(--gold),var(--accent2));color:#fff;border:none;border-radius:10px;padding:10px 20px;font-weight:700;cursor:pointer;font-family:var(--font)">🏆 Nhận chứng chỉ</button>`:''}
            </div>
          </div>`;
        } else { renderQ(); }
      };
      renderQ();
    } else {
      el.innerHTML=`<div style="text-align:center;padding:40px;color:var(--muted)">📝 Quiz sắp ra mắt!</div>`;
    }

  } else if (tab === 'certificate') {
    const enrolled = enrolledCourses.has(currentCourseIdx);
    el.innerHTML=`<div style="text-align:center;padding:16px">
      <div style="background:linear-gradient(135deg,var(--surface2),var(--surface3));border:2px solid ${c.color};border-radius:20px;padding:28px;margin-bottom:20px;position:relative;overflow:hidden">
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:.05;font-size:7rem;pointer-events:none">${c.emoji}</div>
        <div style="font-size:0.68rem;color:${c.color};letter-spacing:3px;text-transform:uppercase;font-weight:700;margin-bottom:10px">🏆 CHỨNG CHỈ HOÀN THÀNH</div>
        <div style="font-family:'Playfair Display',serif;font-size:1.5rem;font-weight:800;margin-bottom:8px">${c.name}</div>
        <div style="color:var(--muted);font-size:0.82rem;margin-bottom:16px">Cấp bởi LearnZone · ${c.instructor||'LearnZone'}</div>
        <div style="display:flex;justify-content:center;gap:24px;font-size:0.78rem;color:var(--muted)">
          <span>📚 ${c.lessons} bài</span><span>⏱ ${c.duration||'—'}</span><span>⭐ ${c.rating}/5</span>
        </div>
      </div>
      ${enrolled
        ?`<p style="color:var(--muted);font-size:0.85rem;margin-bottom:16px">Hoàn thành tất cả bài học để nhận chứng chỉ thực sự!</p>
          <button style="background:linear-gradient(135deg,var(--gold),var(--accent2));color:#fff;border:none;border-radius:12px;padding:12px 28px;font-weight:700;cursor:pointer;font-family:var(--font)" onclick="openCertificate(${currentCourseIdx})">🏆 Xem & Tải chứng chỉ</button>`
        :`<p style="color:var(--muted);font-size:0.85rem;margin-bottom:16px">Đăng ký khoá học để nhận chứng chỉ được công nhận bởi 500+ doanh nghiệp.</p>
          <button class="form-btn" onclick="toggleEnroll(event,${currentCourseIdx});switchTab('certificate')">+ Đăng ký để nhận chứng chỉ</button>`}
    </div>`;

  } else if (tab === 'reviews') {
    const reviews = c.reviews || [
      {avatar:'🧑', name:'Trần Văn B', star:5, text:'Khoá học rất chất lượng!'},
      {avatar:'👩', name:'Lê Thị C', star:5, text:'Áp dụng vào công việc ngay. Rất recommend!'},
      {avatar:'🧑‍💻', name:'Phạm D', star:4, text:'Nội dung tốt, thêm bài tập thực hành sẽ tuyệt hơn.'},
    ];
    el.innerHTML = reviews.map(r=>`
      <div style="background:var(--surface2);border-radius:14px;padding:16px;margin-bottom:12px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
          <span style="font-size:1.4rem">${r.avatar}</span>
          <div><div style="font-weight:700;font-size:0.88rem">${r.name}</div>
          <div style="color:var(--gold);font-size:0.82rem">${'★'.repeat(r.star)}${'☆'.repeat(5-r.star)}</div></div>
        </div>
        <p style="color:var(--muted);font-size:0.85rem;line-height:1.65">${r.text}</p>
      </div>`).join('');
  }
}

function openVideo(ytId, title) {
  const ov=document.createElement('div');
  ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,0.88);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px';
  ov.innerHTML=`<div style="width:100%;max-width:820px;background:var(--surface);border-radius:20px;overflow:hidden;box-shadow:0 32px 80px rgba(0,0,0,.8)">
    <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 18px;border-bottom:1px solid var(--border)">
      <div style="font-weight:700;font-size:0.9rem;display:flex;align-items:center;gap:8px"><span style="color:#ff0000">▶</span>${title}</div>
      <button onclick="this.closest('[style*=fixed]').remove()" style="background:var(--surface2);border:none;color:var(--muted);width:32px;height:32px;border-radius:50%;cursor:pointer;font-size:1rem">✕</button>
    </div>
    <div style="position:relative;padding-bottom:56.25%;height:0;background:#000">
      <iframe src="https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0" style="position:absolute;inset:0;width:100%;height:100%;border:none" allowfullscreen allow="autoplay"></iframe>
    </div>
  </div>`;
  ov.addEventListener('click',e=>{if(e.target===ov)ov.remove();});
  document.body.appendChild(ov);
}


// ── Features ──
function renderFeatures() {
  const grid = document.getElementById('featuresGrid');
  features.forEach(f => {
    const card = document.createElement('div');
    card.className = 'feature-card reveal';
    card.innerHTML = `
      <div class="feature-icon" style="background:${f.bg}">${f.icon}</div>
      <div class="feature-name">${f.name}</div>
      <div class="feature-text">${f.text}</div>`;
    grid.appendChild(card);
  });
}
