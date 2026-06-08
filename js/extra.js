// js/extra.js — LearnZone v3 Extra Features
// Progress Dashboard, Certificate, Advanced Search, Scroll Top, Keyboard Shortcuts

// ══ PROGRESS DASHBOARD ══════════════════════════════════════════════
function renderProgressDashboard() {
  const sec = document.getElementById('progressDashboard');
  if (!sec) return;
  const enrolled = [...enrolledCourses];
  const avgProg = enrolled.length ? Math.round(enrolled.reduce((s,i)=>s+(courses[i]?.progress||0),0)/enrolled.length) : 0;
  const completed = enrolled.filter(i=>(courses[i]?.progress||0)>=100).length;
  const totalXP = currentUser?.xp || 0;
  const catColors = {'Lập trình':'#6c63ff','Thiết kế':'#ff6b9d','Data':'#00e5b0','Kinh doanh':'#f77f00','Ngoại ngữ':'#3a86ff'};
  const catTotal={}, catEnr={};
  courses.forEach((c,i)=>{
    catTotal[c.tag]=(catTotal[c.tag]||0)+1;
    if(enrolledCourses.has(i)) catEnr[c.tag]=(catEnr[c.tag]||0)+1;
  });
  sec.innerHTML = `
    <div class="section-eyebrow">Học tập của tôi</div>
    <div class="section-title">Tiến độ <span>cá nhân</span></div>
    <div class="pd-grid">
      <div class="pd-stat-card reveal"><div class="pd-stat-icon">📚</div><div class="pd-stat-val" style="color:var(--accent)">${enrolled.length}</div><div class="pd-stat-lbl">Khoá đã đăng ký / ${courses.length}</div></div>
      <div class="pd-stat-card reveal"><div class="pd-stat-icon">📈</div><div class="pd-stat-val" style="color:var(--accent2)">${avgProg}%</div><div class="pd-stat-lbl">Tiến độ trung bình</div></div>
      <div class="pd-stat-card reveal"><div class="pd-stat-icon">🏆</div><div class="pd-stat-val" style="color:var(--gold)">${completed}</div><div class="pd-stat-lbl">Khoá đã hoàn thành</div></div>
      <div class="pd-stat-card reveal"><div class="pd-stat-icon">⚡</div><div class="pd-stat-val" style="color:var(--accent3)">${totalXP.toLocaleString()}</div><div class="pd-stat-lbl">Tổng XP tích luỹ</div></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px" id="pdGrid2">
      <div class="pd-chart-wrap">
        <div class="pd-chart-title">📊 Đăng ký theo danh mục</div>
        ${Object.keys(catTotal).map(cat=>{
          const pct=Math.round(((catEnr[cat]||0)/catTotal[cat])*100);
          const col=catColors[cat]||'var(--accent)';
          return `<div class="pd-bar-row"><div class="pd-bar-label">${cat}</div><div class="pd-bar-track"><div class="pd-bar-fill" style="width:${pct}%;background:${col}"></div></div><div class="pd-bar-pct">${catEnr[cat]||0}/${catTotal[cat]}</div></div>`;
        }).join('')}
      </div>
      <div class="pd-chart-wrap">
        <div class="pd-chart-title">📚 Khoá học của tôi</div>
        ${enrolled.length===0
          ? `<div class="pd-empty">📭 Chưa đăng ký khoá nào<br><button class="btn-primary" style="margin-top:14px;font-size:0.82rem;padding:9px 20px" onclick="scrollTo('courses')">Khám phá →</button></div>`
          : enrolled.map(i=>{
              const c=courses[i]; if(!c) return '';
              const p=c.progress||0;
              return `<div class="pd-enrolled-item" onclick="openCourseModal(${i})">
                <div class="pd-enrolled-emoji">${c.emoji}</div>
                <div style="flex:1;min-width:0">
                  <div class="pd-enrolled-name">${c.name}</div>
                  <div class="pd-enrolled-meta">${c.tag} · ${c.instructor||'LearnZone'}</div>
                  <div style="height:4px;background:var(--surface3);border-radius:100px;margin-top:7px;overflow:hidden"><div style="height:100%;width:${p}%;background:linear-gradient(90deg,var(--accent),var(--accent2));border-radius:100px;transition:width 1s ease"></div></div>
                </div>
                <div style="text-align:right;flex-shrink:0">
                  <div class="pd-enrolled-pct">${p}%</div>
                  ${p>=100?'<div style="font-size:0.68rem;color:var(--accent3);font-weight:700">✅ Xong</div>':''}
                </div>
              </div>`;
            }).join('')
        }
      </div>
    </div>`;
  if(window.innerWidth<768){const g=document.getElementById('pdGrid2');if(g)g.style.gridTemplateColumns='1fr';}
  setTimeout(()=>document.querySelectorAll('#progressDashboard .reveal').forEach(el=>revealObserver.observe(el)),50);
}

function showDashboard() {
  const sec=document.getElementById('progressDashboard');
  if(sec){sec.scrollIntoView({behavior:'smooth'});renderProgressDashboard();}
}

// ══ CERTIFICATE GENERATOR ════════════════════════════════════════════
function openCertificate(idx) {
  const c=courses[idx]; if(!c) return;
  const name=currentUser?currentUser.name:'Học Viên LearnZone';
  const d=new Date();
  const ds=`${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`;
  const id='LZ-'+Date.now().toString(36).toUpperCase();
  let m=document.getElementById('certModal');
  if(!m){m=document.createElement('div');m.id='certModal';document.body.appendChild(m);}
  m.innerHTML=`<div class="cert-wrap">
    <button class="cert-close" onclick="closeCertificate()">✕</button>
    <div class="cert-card" id="certCard" style="border-color:${c.color};background:linear-gradient(135deg,${c.color}0a,${c.color}04)">
      <div class="cert-watermark">${c.emoji}</div>
      <div style="font-size:0.65rem;color:${c.color};letter-spacing:3px;text-transform:uppercase;font-weight:700;margin-bottom:10px">🏆 LEARNZONE · CHỨNG CHỈ HOÀN THÀNH</div>
      <div style="font-size:0.82rem;color:var(--muted);margin-bottom:6px">Chứng nhận rằng</div>
      <div style="font-family:'Playfair Display',serif;font-size:1.5rem;font-weight:800;margin-bottom:10px">${name}</div>
      <div style="width:70px;height:2px;margin:0 auto 14px;background:linear-gradient(90deg,${c.color},${c.color}66)"></div>
      <div style="font-size:0.82rem;color:var(--muted);margin-bottom:6px">đã hoàn thành khoá học</div>
      <div style="font-family:'Playfair Display',serif;font-size:1.5rem;font-weight:800;color:${c.color};margin-bottom:18px;line-height:1.3">${c.name}</div>
      <div style="display:flex;justify-content:center;gap:24px;font-size:0.75rem;color:var(--muted);margin-bottom:14px">
        <div style="text-align:center"><div style="font-weight:700;color:var(--text);font-size:0.88rem">${c.lessons}</div>Bài học</div>
        <div style="text-align:center"><div style="font-weight:700;color:var(--text);font-size:0.88rem">${c.duration||'—'}</div>Thời lượng</div>
        <div style="text-align:center"><div style="font-weight:700;color:var(--gold);font-size:0.88rem">★ ${c.rating}</div>Đánh giá</div>
        <div style="text-align:center"><div style="font-weight:700;color:var(--text);font-size:0.88rem">${ds}</div>Ngày cấp</div>
      </div>
      <div style="font-size:0.65rem;color:var(--muted);opacity:.5">ID: ${id} · learnzone.vn</div>
    </div>
    <div class="cert-btns">
      <button class="cert-btn primary" onclick="printCertificate()">🖨️ In / Tải PDF</button>
      <button class="cert-btn ghost" onclick="shareCertificate('${c.name.replace(/'/g,"\\'").replace(/"/g,'\\"')}')">🔗 Chia sẻ</button>
      <button class="cert-btn ghost" onclick="closeCertificate()">✕ Đóng</button>
    </div>
    <div style="text-align:center;margin-top:12px;font-size:0.75rem;color:var(--muted)">Được công nhận bởi 500+ doanh nghiệp tại Việt Nam</div>
  </div>`;
  m.classList.add('open');
  m.onclick=e=>{if(e.target===m)closeCertificate();};
}

function closeCertificate() {
  const m=document.getElementById('certModal');
  if(m) m.classList.remove('open');
}

function printCertificate() {
  const card=document.getElementById('certCard');
  if(!card) return;
  const w=window.open('','_blank');
  w.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8">
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Be+Vietnam+Pro:wght@400;600;700&display=swap" rel="stylesheet">
    <style>body{margin:0;padding:40px;font-family:'Be Vietnam Pro',sans-serif;background:#f8f8ff;color:#1a1a2e;-webkit-print-color-adjust:exact;print-color-adjust:exact}.cert-card{border:2px solid;border-radius:18px;padding:40px;text-align:center}@media print{body{padding:20px}}</style>
  </head><body>${card.outerHTML}</body></html>`);
  w.document.close();
  setTimeout(()=>{w.focus();w.print();},700);
}

function shareCertificate(name) {
  const msg=`Tôi vừa hoàn thành khoá học "${name}" trên LearnZone! 🎉 learnzone.vn`;
  if(navigator.share){navigator.share({title:`Chứng chỉ ${name}`,text:msg,url:location.href});}
  else{navigator.clipboard?.writeText(msg);showToast('Đã copy link chia sẻ!','🔗');}
}

// ══ ADVANCED SEARCH ══════════════════════════════════════════════════
let searchSortBy='default', searchLevel='Tất cả';

function initAdvancedSearch() {
  const bar=document.querySelector('.search-filter-bar');
  if(!bar||document.getElementById('advRow')) return;
  const row=document.createElement('div');
  row.id='advRow'; row.className='search-adv-row';
  row.innerHTML=`
    <select class="search-adv-select" id="sortSel" onchange="searchSortBy=this.value;filterCourses()">
      <option value="default">📋 Mặc định</option>
      <option value="rating">⭐ Đánh giá cao nhất</option>
      <option value="students">👥 Nhiều học viên nhất</option>
      <option value="lessons">📚 Nhiều bài nhất</option>
    </select>
    <select class="search-adv-select" id="lvlSel" onchange="searchLevel=this.value;filterCourses()">
      <option value="Tất cả">🎯 Mọi trình độ</option>
      <option value="Cơ bản">🟢 Cơ bản</option>
      <option value="Trung cấp">🟡 Trung cấp</option>
      <option value="Nâng cao">🔴 Nâng cao</option>
    </select>
    <button class="search-clear" onclick="clearSearch()">✕ Xoá bộ lọc</button>
    <span id="cntBadge" style="font-size:0.78rem;color:var(--muted);font-weight:600"></span>`;
  bar.after(row);
}

function clearSearch() {
  document.getElementById('courseSearch').value='';
  if(document.getElementById('sortSel')) document.getElementById('sortSel').value='default';
  if(document.getElementById('lvlSel'))  document.getElementById('lvlSel').value='Tất cả';
  searchSortBy='default'; searchLevel='Tất cả'; activeFilter='Tất cả';
  document.querySelectorAll('.filter-btn').forEach((b,i)=>b.classList.toggle('active',i===0));
  filterCourses();
}

// ══ OVERRIDE filterCourses ══════════════════════════════════════════
function filterCourses() {
  const grid=document.getElementById('coursesGrid');
  const search=(document.getElementById('courseSearch')?.value||'').toLowerCase();
  let list=courses.map((c,i)=>({c,i})).filter(({c})=>{
    const mf=activeFilter==='Tất cả'||c.tag===activeFilter;
    const ms=c.name.toLowerCase().includes(search)||c.desc.toLowerCase().includes(search)||
              c.tag.toLowerCase().includes(search)||(c.instructor||'').toLowerCase().includes(search);
    const ml=searchLevel==='Tất cả'||c.level===searchLevel;
    return mf&&ms&&ml;
  });
  if(searchSortBy==='rating')   list.sort((a,b)=>b.c.rating-a.c.rating);
  else if(searchSortBy==='students') list.sort((a,b)=>b.c.students-a.c.students);
  else if(searchSortBy==='lessons')  list.sort((a,b)=>b.c.lessons-a.c.lessons);
  const badge=document.getElementById('cntBadge');
  if(badge) badge.textContent=list.length?`${list.length} khoá học`:'';
  grid.innerHTML='';
  if(list.length===0){
    grid.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--muted)"><div style="font-size:2.5rem;margin-bottom:12px">😕</div><div style="font-weight:700;margin-bottom:8px">Không tìm thấy khoá học</div><button class="search-clear" style="margin-top:4px" onclick="clearSearch()">Xoá bộ lọc</button></div>`;
    return;
  }
  list.forEach(({c,i},idx)=>{
    const card=document.createElement('div');
    card.className='course-card reveal';
    card.style.transitionDelay=Math.min(idx,8)*.06+'s';
    const enrolled=enrolledCourses.has(i), saved=savedCourses.has(i);
    const isNew=i>=courses.length-9, isFree=c.price==='Miễn phí';
    card.innerHTML=`
      ${isNew?'<div class="new-badge">MỚI</div>':''}
      ${isFree?'<div class="free-badge">FREE</div>':''}
      <div class="course-thumb" style="background:${c.color}18">
        <span style="font-size:3.5rem;filter:drop-shadow(0 4px 14px ${c.color}88)">${c.emoji}</span>
        <div class="course-thumb-overlay"><div class="course-play-btn" onclick="openCourseModal(${i})">▶</div></div>
      </div>
      <div class="course-body">
        <div class="course-top-row">
          <div class="course-tag" style="color:${c.color}">${c.tag}</div>
          <button class="course-bookmark ${saved?'saved':''}" onclick="toggleSave(event,${i})">${saved?'🔖':'🏷️'}</button>
        </div>
        <div class="course-name">${c.name}</div>
        <div class="course-desc">${c.desc}</div>
        <div style="font-size:0.73rem;color:var(--muted);margin-bottom:8px">👨‍🏫 ${c.instructor||'LearnZone'} &nbsp;·&nbsp; ⏱ ${c.duration||c.lessons+' bài'}</div>
        <div class="course-meta">
          <span class="course-rating">★ ${c.rating} · ${(c.students/1000).toFixed(1)}k học viên</span>
          <span class="level-badge" style="background:${c.color}18;color:${c.color}">${c.level}</span>
        </div>
        <div class="progress-row">
          <div class="progress-bar"><div class="progress-fill" style="width:0%" data-width="${c.progress}%"></div></div>
          <span class="progress-pct">${c.progress}%</span>
        </div>
        <div style="display:flex;gap:8px;margin-top:12px">
          <button class="course-enroll-btn ${enrolled?'enrolled':''}" style="flex:1" onclick="toggleEnroll(event,${i})">
            ${enrolled?'✓ Đã đăng ký':'+ Đăng ký học'}
          </button>
          ${enrolled&&(c.progress||0)>=100?`<button style="background:linear-gradient(135deg,var(--gold),var(--accent2));border:none;border-radius:10px;padding:0 13px;color:#fff;font-size:0.8rem;font-weight:700;cursor:pointer;font-family:var(--font)" onclick="openCertificate(${i})">🏆</button>`:''}
        </div>
      </div>`;
    card.addEventListener('click',e=>{
      if(e.target.closest('.course-bookmark')||e.target.closest('button')) return;
      openCourseModal(i);
    });
    card.querySelector('.course-thumb-overlay').style.pointerEvents='none';
    card.querySelector('.course-play-btn').style.pointerEvents='all';
    grid.appendChild(card);
  });
  setTimeout(()=>document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el)),50);
  updateSavedCount();
}

// ══ OVERRIDE toggleEnroll ════════════════════════════════════════════
function toggleEnroll(e,i) {
  if(e&&e.stopPropagation) e.stopPropagation();
  if(!currentUser){openLogin();showToast('Vui lòng đăng nhập!','⚠️');return;}
  if(enrolledCourses.has(i)){
    enrolledCourses.delete(i); showToast('Đã huỷ đăng ký','❌');
  } else {
    enrolledCourses.add(i); showToast(`Đã đăng ký: ${courses[i].name}`,'🎉');
    if(currentUser){currentUser.xp+=50;updateNavAuth();}
  }
  filterCourses();
  if(document.getElementById('progressDashboard').style.display!=='none') renderProgressDashboard();
}

// ══ SCROLL TO TOP ════════════════════════════════════════════════════
function initScrollTop() {
  const btn=document.createElement('button');
  btn.id='scrollTopBtn'; btn.title='Lên đầu trang'; btn.textContent='↑';
  btn.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
  document.body.appendChild(btn);
  window.addEventListener('scroll',()=>btn.classList.toggle('show',window.scrollY>500));
}

// ══ KEYBOARD SHORTCUTS ═══════════════════════════════════════════════
function initKeyboardShortcuts() {
  document.addEventListener('keydown',e=>{
    if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA') return;
    if(e.key==='/'){e.preventDefault();document.getElementById('courseSearch')?.focus();}
    if(e.key==='Escape'){closeCourseModal();closeLogin();closeCertificate();}
  });
}
