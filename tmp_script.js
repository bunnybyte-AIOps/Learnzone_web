
// ══ STATE ══════════════════════════════════════════════════════════
let gold=340,diamond=12,xp=2850;
let bunnyHunger=72,bunnyHappy=85,bunnyOutfit='🐰';
let lastGame='quiz';
let qInterval=null,qTimeLeft=30;
let qIdx=0,qScore=0,qGoldEarned=0;
let fcIdx=0,fcFlipped=false,fcCorrect=0;
let wmSelected={left:null,right:null},wmMatched=0;
let ccIdx=0,ccBlanks=[],ccCorrect=0;
let bhIdx=0,bhGuesses=[],bhFound=0;

// ══ DATA ═══════════════════════════════════════════════════════════
const flashCards=[
  {term:'Python',def:'Ngôn ngữ lập trình bậc cao, dễ học',ex:'Dùng trong AI, web, automation, data'},
  {term:'Variable',def:'Vùng nhớ lưu trữ dữ liệu có thể thay đổi',ex:'x = 10 → x là biến chứa giá trị 10'},
  {term:'Function',def:'Khối code thực hiện một nhiệm vụ cụ thể',ex:'def greet(name): return "Hello " + name'},
  {term:'Loop',def:'Vòng lặp thực thi code nhiều lần',ex:'for i in range(5): print(i)'},
  {term:'List',def:'Cấu trúc dữ liệu lưu nhiều phần tử có thứ tự',ex:'fruits = ["apple","banana","cherry"]'},
  {term:'Dictionary',def:'Cấu trúc lưu cặp key-value',ex:'person = {"name":"An","age":20}'},
  {term:'Class',def:'Bản thiết kế để tạo ra các đối tượng (object)',ex:'class Dog: def __init__(self,name): ...'},
  {term:'API',def:'Giao diện lập trình ứng dụng để giao tiếp giữa các service',ex:'fetch("https://api.example.com/users")'},
];

const quizQuestions=[
  {cat:'JavaScript',q:'typeof null trong JavaScript trả về gì?',opts:['"null"','"undefined"','"object"','"boolean"'],ans:2,ex:'Bug nổi tiếng: typeof null === "object"'},
  {cat:'Python',q:'List comprehension nào đúng?',opts:['[x*2 for x in range(5)]','(x*2 for x in range(5))','[for x: x*2]','list(x*2,range(5))'],ans:0,ex:'[x*2 for x in range(5)] → [0,2,4,6,8]'},
  {cat:'CSS',q:'display:flex kích hoạt loại layout nào?',opts:['Grid','Flexbox','Block','Inline'],ans:1,ex:'Flexbox cho phép căn chỉnh linh hoạt theo 1 chiều'},
  {cat:'JavaScript',q:'Arrow function khác function thường ở điểm nào?',opts:['Tốc độ','Cách bind this','Số tham số','Kiểu trả về'],ans:1,ex:'Arrow function kế thừa this từ scope ngoài (lexical this)'},
  {cat:'Python',q:'__init__ trong class Python có tác dụng gì?',opts:['Huỷ object','Khởi tạo instance','Import module','Kế thừa class'],ans:1,ex:'Constructor – tự động gọi khi tạo instance mới'},
  {cat:'Database',q:'SQL JOIN dùng để làm gì?',opts:['Xoá bảng','Kết hợp dữ liệu nhiều bảng','Tạo index','Backup DB'],ans:1,ex:'INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL JOIN'},
];

const wordMatchData=[
  {left:'Variable',right:'Lưu trữ dữ liệu có thể thay đổi'},
  {left:'Function',right:'Khối code thực hiện nhiệm vụ cụ thể'},
  {left:'Array',right:'Danh sách các phần tử có thứ tự'},
  {left:'Object',right:'Tập hợp thuộc tính và phương thức'},
  {left:'Loop',right:'Lặp lại code nhiều lần'},
  {left:'Condition',right:'Kiểm tra điều kiện đúng/sai'},
];

const codeChallenges=[
  {cat:'Python — Hàm cơ bản',task:'Điền vào chỗ trống để tạo hàm tính tổng danh sách:',
   lines:['def calculate_sum(numbers):','    total = ___1___','    for num in numbers:','        total ___2___ num','    return total','','result = calculate_sum([1,2,3,4,5])'],
   blanks:[{line:1,blank:'___1___',answer:'0'},{line:3,blank:'___2___',answer:'+='}],
   choices:['0','1','+=','-=','*=','total','None','[]'],
   explain:'Khởi tạo total=0, sau đó dùng += để cộng dồn từng phần tử'},
  {cat:'JavaScript — Array Methods',task:'Dùng array method để lọc số chẵn từ mảng:',
   lines:['const numbers = [1,2,3,4,5,6,7,8];','','const evens = numbers.___1___(','    num => num ___2___ 2 === 0','  );','','console.log(evens); // [2,4,6,8]'],
   blanks:[{line:2,blank:'___1___',answer:'filter'},{line:3,blank:'___2___',answer:'%'}],
   choices:['filter','map','reduce','find','%','**','/','//'],
   explain:'filter() giữ lại phần tử thoả điều kiện. % là toán tử chia lấy dư'},
];

const bugHunts=[
  {cat:'Bug Hunt — Python',task:'Tìm các dòng có lỗi trong code sau (có thể có nhiều hơn 1):',
   lines:[
     'def calculate_average(numbers):',
     '    if len(numbers) = 0:',      // bug: = should be ==
     '        return 0',
     '    total = sum(numbers)',
     '    return total / len(numbers)',
     '',
     'scores = [85, 92, 78, 95]',
     'avg = calculate_average(scores)',
     'print("Average: " + avg)',       // bug: can't concat str + number
   ],
   bugs:[1,8],
   explains:{1:'Dòng 2: Dùng = (gán) thay vì == (so sánh). Phải là: if len(numbers) == 0',8:'Dòng 9: Không thể nối str + number trực tiếp. Phải là: str(avg) hoặc f"Average: {avg}"'}
  },
];

// ══ SHOP DATA ══════════════════════════════════════════════════════
const skins=[
  {emoji:'🐰',name:'Mặc định',price:0,currency:'gold',owned:true},
  {emoji:'🐇',name:'Thỏ Trắng',price:50,currency:'gold',owned:false},
  {emoji:'🦊',name:'Cáo Nhỏ',price:200,currency:'gold',owned:false},
  {emoji:'🐱',name:'Mèo Dễ',price:150,currency:'gold',owned:false},
  {emoji:'🐼',name:'Gấu Trúc',price:5,currency:'diamond',owned:false},
  {emoji:'🦋',name:'Bướm Bay',price:8,currency:'diamond',owned:false},
];
const accessories=[
  {emoji:'🎩',name:'Mũ Lịch',price:80,currency:'gold',owned:false},
  {emoji:'👓',name:'Kính Sang',price:60,currency:'gold',owned:false},
  {emoji:'🎀',name:'Nơ Hồng',price:40,currency:'gold',owned:false},
  {emoji:'⭐',name:'Ngôi Sao',price:3,currency:'diamond',owned:false},
];
const bgs=[
  {emoji:'🌸',name:'Hoa Anh Đào',price:100,currency:'gold',owned:false},
  {emoji:'🌈',name:'Cầu Vồng',price:5,currency:'diamond',owned:false},
  {emoji:'🏡',name:'Ngôi Nhà',price:120,currency:'gold',owned:false},
];

// ══ HELPERS ════════════════════════════════════════════════════════
function updateUI(){
  document.getElementById('goldAmt').textContent=gold;
  document.getElementById('diamondAmt').textContent=diamond;
  document.getElementById('xpAmt').textContent=xp.toLocaleString();
}
function showToast(msg,type=''){
  const t=document.getElementById('toast');
  t.textContent=msg; t.className='toast '+(type||'');
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2500);
}
function goHome(){
  clearInterval(qInterval);
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById('homeScreen').classList.add('active');
}
function goScreen(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
function showResult(score,total,goldEarned,diamEarned,xpEarned){
  const pct=Math.round(score/total*100);
  const emojis=['😅','😊','🎉','🏆'];
  const idx=pct<50?0:pct<75?1:pct<90?2:3;
  document.getElementById('resultEmoji').textContent=emojis[idx];
  document.getElementById('resultScore').textContent=score+'/'+total;
  document.getElementById('resultLabel').textContent=pct>=90?'Xuất sắc! Bông rất tự hào về bạn!':pct>=70?'Tốt lắm! Bông cổ vũ bạn!':'Cố lên nhé! Bông tin bạn làm được!';
  document.getElementById('rewardGold').textContent=goldEarned;
  document.getElementById('rewardDiamond').textContent=diamEarned;
  document.getElementById('rewardXP').textContent=xpEarned;
  document.getElementById('resultBunnyEmoji').textContent=bunnyOutfit;
  const msgs=['Cảm ơn bạn đã chơi, mình vui lắm!','Bạn giỏi quá, mình học theo nhé!','Wow tuyệt vời! Mình muốn ăn cà rốt để ăn mừng!','Bạn siêu đỉnh! Mình tự hào làm bạn của bạn!'];
  document.getElementById('resultBunnyMsg').textContent='"'+msgs[idx]+'"';
  gold+=goldEarned; diamond+=diamEarned; xp+=xpEarned;
  bunnyHappy=Math.min(100,bunnyHappy+10);
  updateUI(); updateBunnyUI();
  goScreen('resultScreen');
}

// ══ BUNNY ══════════════════════════════════════════════════════════
function updateBunnyUI(){
  document.getElementById('hungerFill').style.width=bunnyHunger+'%';
  document.getElementById('happyFill').style.width=bunnyHappy+'%';
  document.getElementById('hungerBig').style.width=bunnyHunger+'%';
  document.getElementById('happyBig').style.width=bunnyHappy+'%';
  document.getElementById('hungerPct').textContent=bunnyHunger+'%';
  document.getElementById('happyPct').textContent=bunnyHappy+'%';
  document.getElementById('homeAvatar').textContent=bunnyOutfit;
  document.getElementById('bigAvatar').textContent=bunnyOutfit;
  const mood=bunnyHappy>70?'Đang vui vẻ và học hành chăm chỉ!':bunnyHappy>40?'Hơi buồn, cần được chơi thêm...':'Đang rất buồn, cần chăm sóc ngay!';
  document.getElementById('bunnyMood').textContent=mood;
  document.getElementById('bunnyStatus').textContent=mood;
  const bigAvatar=document.getElementById('bigAvatar');
  if(bunnyHappy>60) bigAvatar.classList.add('happy');
  else bigAvatar.classList.remove('happy');
}
function feedBunny(){
  if(gold<10){showToast('Không đủ vàng!','');return;}
  gold-=10; bunnyHunger=Math.min(100,bunnyHunger+25); bunnyHappy=Math.min(100,bunnyHappy+5);
  updateUI(); updateBunnyUI();
  showToast(bunnyOutfit+' Mmm ngon quá! +25 no bụng','success');
}
function playBunny(){
  if(gold<5){showToast('Không đủ vàng!','');return;}
  gold-=5; bunnyHappy=Math.min(100,bunnyHappy+20);
  updateUI(); updateBunnyUI();
  showToast(bunnyOutfit+' Vui quá! +20 hạnh phúc','success');
}
function bathBunny(){
  if(gold<15){showToast('Không đủ vàng!','');return;}
  gold-=15; bunnyHappy=Math.min(100,bunnyHappy+15); bunnyHunger=Math.min(100,bunnyHunger+5);
  updateUI(); updateBunnyUI();
  showToast(bunnyOutfit+' Sạch sẽ thơm tho! +15 hạnh phúc','success');
}
function studyBunny(){
  bunnyHappy=Math.min(100,bunnyHappy+10); xp+=20;
  updateUI(); updateBunnyUI();
  showToast(bunnyOutfit+' Học cùng bạn vui lắm! +20 XP','success');
}

function switchBunnyTab(tab){
  document.querySelectorAll('.tab-btn-b').forEach((b,i)=>b.classList.toggle('active',['skin','accessory','bg'][i]===tab));
  const data=tab==='skin'?skins:tab==='accessory'?accessories:bgs;
  const grid=document.getElementById('shopContent');
  grid.innerHTML='<div class="shop-grid">'+data.map((item,i)=>`
    <div class="shop-item ${item.owned?'owned':''}" onclick="buyItem('${tab}',${i})">
      <div class="shop-emoji">${item.emoji}</div>
      <div class="shop-name">${item.name}</div>
      <div class="shop-price ${item.owned?'owned-tag':item.currency==='gold'?'gold-price':'diamond-price'}">
        ${item.owned?'✅ Đã có':(item.currency==='gold'?'🪙':'💎')+' '+item.price}
      </div>
    </div>`).join('')+'</div>';
}

function buyItem(type,idx){
  const data=type==='skin'?skins:type==='accessory'?accessories:bgs;
  const item=data[idx];
  if(item.owned){
    if(type==='skin'){bunnyOutfit=item.emoji;updateBunnyUI();showToast('Đã mặc: '+item.name,'success');}
    return;
  }
  const cost=item.price;
  if(item.currency==='gold'&&gold<cost){showToast('Không đủ vàng! Cần '+cost+'🪙','');return;}
  if(item.currency==='diamond'&&diamond<cost){showToast('Không đủ kim cương! Cần '+cost+'💎','');return;}
  if(item.currency==='gold') gold-=cost; else diamond-=cost;
  item.owned=true;
  if(type==='skin'){bunnyOutfit=item.emoji;updateBunnyUI();}
  updateUI(); switchBunnyTab(type);
  showToast('Mua thành công: '+item.emoji+' '+item.name,'gold');
}

// ══ START GAME ═════════════════════════════════════════════════════
function startGame(game){
  lastGame=game; clearInterval(qInterval);
  if(game==='flashcard') startFlashCard();
  else if(game==='quiz') startQuiz();
  else if(game==='wordmatch') startWordMatch();
  else if(game==='codechallenge') startCodeChallenge();
  else if(game==='bughunt') startBugHunt();
}

// ══ FLASH CARDS ═════════════════════════════════════════════════════
function startFlashCard(){
  fcIdx=0;fcFlipped=false;fcCorrect=0;
  document.getElementById('fcGold').textContent=0;
  document.getElementById('fcCorrect').textContent=0;
  document.getElementById('fcTotal').textContent=0;
  document.getElementById('fcTotalCards').textContent=flashCards.length;
  goScreen('flashcardScreen');
  loadFlashCard();
}
function loadFlashCard(){
  if(fcIdx>=flashCards.length){showResult(fcCorrect,flashCards.length,fcCorrect*5,0,fcCorrect*20);return;}
  const c=flashCards[fcIdx];
  document.getElementById('fcTerm').textContent=c.term;
  document.getElementById('fcDef').textContent=c.def;
  document.getElementById('fcExample').textContent=c.ex;
  document.getElementById('fcCurrent').textContent=fcIdx+1;
  document.getElementById('fcProgress').style.width=(fcIdx/flashCards.length*100)+'%';
  document.getElementById('flashcard').classList.remove('flipped');
  document.getElementById('fcFlipHint').style.display='block';
  document.getElementById('fcControls').style.display='none';
  fcFlipped=false;
}
function flipCard(){
  if(fcFlipped) return;
  document.getElementById('flashcard').classList.toggle('flipped');
  fcFlipped=true;
  document.getElementById('fcFlipHint').style.display='none';
  document.getElementById('fcControls').style.display='flex';
}
function fcAnswer(knew){
  if(knew){
    fcCorrect++;
    document.getElementById('fcCorrect').textContent=fcCorrect;
    document.getElementById('fcGold').textContent=fcCorrect*5;
    showToast('✅ Tuyệt! +5🪙 +20XP','success');
  }else{
    showToast('📖 Ôn lại nhé!','');
  }
  fcIdx++;
  document.getElementById('fcTotal').textContent=fcIdx;
  setTimeout(loadFlashCard,300);
}

// ══ QUIZ DUEL ══════════════════════════════════════════════════════
let botScore_=0,playerScore_=0;
function startQuiz(){
  qIdx=0;qScore=0;qGoldEarned=0;botScore_=0;playerScore_=0;
  document.getElementById('qGold').textContent=0;
  document.getElementById('playerScore').textContent=0;
  document.getElementById('botScore').textContent=0;
  goScreen('quizScreen');
  loadQuestion();
}
function loadQuestion(){
  clearInterval(qInterval);
  if(qIdx>=quizQuestions.length){
    const won=playerScore_>=botScore_;
    const diam=won?1:0;
    showResult(qScore,quizQuestions.length,qGoldEarned,diam,qScore*50);
    return;
  }
  const q=quizQuestions[qIdx];
  document.getElementById('qCat').textContent=q.cat;
  document.getElementById('qText').textContent=q.q;
  document.getElementById('qNum').textContent=qIdx+1;
  document.getElementById('qProgress').style.width=((qIdx/quizQuestions.length)*100)+'%';
  document.getElementById('qFeedback').style.display='none';
  document.getElementById('qNext').style.display='none';
  qTimeLeft=30;
  document.getElementById('qTimer').textContent=qTimeLeft;
  document.getElementById('timerDisplay').textContent=qTimeLeft;
  document.getElementById('timerDisplay').classList.remove('urgent');

  const opts=document.getElementById('qOptions');
  opts.innerHTML=q.opts.map((o,i)=>`
    <button class="opt-btn" onclick="answerQuiz(${i})" id="qopt${i}">
      <div class="opt-letter">${String.fromCharCode(65+i)}</div>${o}
    </button>`).join('');

  qInterval=setInterval(()=>{
    qTimeLeft--;
    document.getElementById('qTimer').textContent=qTimeLeft;
    document.getElementById('timerDisplay').textContent=qTimeLeft;
    if(qTimeLeft<=10) document.getElementById('timerDisplay').classList.add('urgent');
    if(qTimeLeft<=0){clearInterval(qInterval);autoFail();}
  },1000);
}
function answerQuiz(chosen){
  clearInterval(qInterval);
  const q=quizQuestions[qIdx];
  document.querySelectorAll('.opt-btn').forEach(b=>b.disabled=true);
  const correct=chosen===q.ans;
  document.getElementById('qopt'+chosen).classList.add(correct?'correct':'wrong');
  document.getElementById('qopt'+q.ans).classList.add('correct');
  const fb=document.getElementById('qFeedback');
  fb.style.display='block';

  const botRight=Math.random()>0.45;
  if(correct){
    qScore++;playerScore_++;
    const goldGain=Math.max(5,qTimeLeft*1);qGoldEarned+=goldGain;
    document.getElementById('qGold').textContent=qGoldEarned;
    fb.textContent='✅ Đúng rồi! '+q.ex+' (+'+goldGain+'🪙)';
    showToast('+'+goldGain+'🪙 +50XP','gold');
  }else{
    if(botRight) botScore_++;
    fb.textContent='❌ Sai! '+q.ex;
  }
  document.getElementById('playerScore').textContent=playerScore_;
  document.getElementById('botScore').textContent=botScore_;
  document.getElementById('qNext').style.display='block';
}
function autoFail(){
  const q=quizQuestions[qIdx];
  document.querySelectorAll('.opt-btn').forEach(b=>b.disabled=true);
  document.getElementById('qopt'+q.ans).classList.add('correct');
  document.getElementById('qFeedback').textContent='⏰ Hết giờ! '+q.ex;
  document.getElementById('qFeedback').style.display='block';
  document.getElementById('qNext').style.display='block';
  botScore_++;
  document.getElementById('botScore').textContent=botScore_;
}
function nextQuestion(){qIdx++;loadQuestion();}

// ══ WORD MATCH ═════════════════════════════════════════════════════
let wmData=[],wmLeftSel=null,wmRightSel=null,wmMatchedPairs=0,wmGold=0;
function startWordMatch(){
  wmMatchedPairs=0;wmLeftSel=null;wmRightSel=null;wmGold=0;
  wmData=[...wordMatchData].sort(()=>Math.random()-.5);
  document.getElementById('wmGold').textContent=0;
  document.getElementById('wmLeftCount').textContent=wmData.length;
  goScreen('wordmatchScreen');
  renderWordMatch();
}
function renderWordMatch(){
  const rights=[...wmData].sort(()=>Math.random()-.5);
  const leftEl=document.getElementById('wmLeftItems');
  const rightEl=document.getElementById('wmRight');
  if(leftEl){
    leftEl.innerHTML=wmData.map((d,i)=>`<div class="match-item" id="wml${i}" onclick="selectMatch('left',${i},'${d.left}')">${d.left}</div>`).join('');
  }
  if(rightEl){
    rightEl.innerHTML=rights.map((d,i)=>`<div class="match-item" id="wmr${i}" onclick="selectMatch('right',${i},'${d.right}')">${d.right}</div>`).join('');
  }
}
function selectMatch(side,idx,val){
  if(side==='left'){
    document.querySelectorAll('#wmLeftItems .match-item').forEach(el=>el.classList.remove('selected'));
    const el=document.getElementById('wml'+idx);
    if(el && !el.classList.contains('matched')){
      el.classList.add('selected');
      wmLeftSel={idx,val};
    }
  } else {
    document.querySelectorAll('#wmRight .match-item').forEach(el=>{if(!el.classList.contains('matched'))el.classList.remove('selected');});
    const el=document.getElementById('wmr'+idx);
    if(el && !el.classList.contains('matched')){
      el.classList.add('selected');
      wmRightSel={idx,val};
    }
  }
  if(wmLeftSel&&wmRightSel){
    const match=wmData.find(d=>d.left===wmLeftSel.val&&d.right===wmRightSel.val);
    const leftEl=document.getElementById('wml'+wmLeftSel.idx);
    const rightEl=document.getElementById('wmr'+wmRightSel.idx);
    if(match && leftEl && rightEl){
      leftEl.classList.replace('selected','matched');
      rightEl.classList.replace('selected','matched');
      wmMatchedPairs++;wmGold+=8;
      document.getElementById('wmGold').textContent=wmGold;
      document.getElementById('wmLeftCount').textContent=wmData.length-wmMatchedPairs;
      showToast('✅ Đúng cặp! +8🪙','success');
      if(wmMatchedPairs>=wmData.length){setTimeout(()=>showResult(wmMatchedPairs,wmData.length,wmGold,0,wmMatchedPairs*30),600);}
    } else {
      if(leftEl) leftEl.classList.add('wrong-flash');
      if(rightEl) rightEl.classList.add('wrong-flash');
      setTimeout(()=>{ if(leftEl) leftEl.classList.remove('selected','wrong-flash'); if(rightEl) rightEl.classList.remove('selected','wrong-flash'); },500);
    }
    wmLeftSel=null;wmRightSel=null;
  }
}

// ══ CODE CHALLENGE ══════════════════════════════════════════════════
function startCodeChallenge(){
  ccIdx=0;ccCorrect=0;
  document.getElementById('ccDiamond').textContent=0;
  document.getElementById('ccCorrect').textContent=0;
  document.getElementById('ccTotal').textContent=codeChallenges.length;
  goScreen('codechallengeScreen');
  loadCodeChallenge();
}
function loadCodeChallenge(){
  if(ccIdx>=codeChallenges.length){showResult(ccCorrect,codeChallenges.length,0,ccCorrect*2,ccCorrect*80);return;}
  const ch=codeChallenges[ccIdx];
  document.getElementById('ccCat').textContent=ch.cat;
  document.getElementById('ccTask').textContent=ch.task;
  document.getElementById('ccFeedback').style.display='none';
  document.getElementById('ccNext').style.display='none';

  let lineHTML=ch.lines.map((line,i)=>{
    let l=line;
    ch.blanks.forEach(b=>{if(b.line===i)l=l.replace(b.blank,`<span class="code-blank" id="blank_${i}" data-line="${i}">${b.blank}</span>`);});
    return`<div class="code-line"><span class="code-num">${i+1}</span><span style="color:#c9d1d9">${l}</span></div>`;
  }).join('');
  document.getElementById('ccCode').innerHTML=lineHTML;

  document.getElementById('ccChoices').innerHTML=ch.choices.map(c=>`
    <button class="code-choice" onclick="fillBlank('${c}',this)">${c}</button>`).join('');

  ccBlanks=ch.blanks.map(b=>({...b,filled:false,userAns:''}));
}
let activeBlank=null;
function fillBlank(val,btn){
  const blanks=document.querySelectorAll('.code-blank:not(.filled-correct):not(.filled-wrong)');
  let target=null;
  blanks.forEach(b=>{if(!target&&!b.dataset.filled)target=b;});
  if(!target)return;
  target.textContent=val;target.dataset.filled='yes';btn.classList.add('used');

  const ch=codeChallenges[ccIdx];
  const lineIdx=parseInt(target.id.split('_')[1]);
  const blankDef=ccBlanks.find(b=>b.line===lineIdx);
  if(blankDef){
    blankDef.filled=true;blankDef.userAns=val;
    if(val===blankDef.answer){target.classList.add('filled-correct');}
    else{target.classList.add('filled-wrong');}
  }

  const allFilled=ccBlanks.every(b=>b.filled);
  if(allFilled){
    const allRight=ccBlanks.every(b=>b.userAns===b.answer);
    if(allRight){ccCorrect++;document.getElementById('ccDiamond').textContent=ccCorrect*2;document.getElementById('ccCorrect').textContent=ccCorrect;showToast('🎉 Hoàn hảo! +2💎','gold');}
    else{showToast('❌ Có lỗi, xem giải thích nhé','');}
    document.getElementById('ccFeedback').textContent='💡 '+ch.explain;
    document.getElementById('ccFeedback').style.display='block';
    document.getElementById('ccNext').style.display='block';
  }
}
function nextCodeChallenge(){ccIdx++;loadCodeChallenge();}

// ══ BUG HUNT ════════════════════════════════════════════════════════
function startBugHunt(){
  bhIdx=0;bhGuesses=[];bhFound=0;
  document.getElementById('bhDiamond').textContent=0;
  document.getElementById('bhFound').textContent=0;
  goScreen('bughuntScreen');
  loadBugHunt();
}
function loadBugHunt(){
  if(bhIdx>=bugHunts.length){showResult(bhFound,3,0,bhFound*3,bhFound*100);return;}
  const hunt=bugHunts[bhIdx];
  bhGuesses=[];
  document.getElementById('bhCat').textContent=hunt.cat;
  document.getElementById('bhTask').textContent=hunt.task;
  document.getElementById('bhTotal').textContent=hunt.bugs.length;
  document.getElementById('bhFound').textContent=0;
  document.getElementById('bhFeedback').style.display='none';
  document.getElementById('bhReveal').style.display='block';
  document.getElementById('bhNext').style.display='none';

  document.getElementById('bhCode').innerHTML=hunt.lines.map((line,i)=>`
    <div class="bug-line" id="bhline${i}" onclick="toggleBugGuess(${i})" data-idx="${i}">
      <span class="code-num" style="color:#444;min-width:20px;text-align:right;user-select:none">${i+1}</span>
      <span style="color:#c9d1d9;font-family:'Courier New',monospace;font-size:0.83rem;line-height:1.8">${line||' '}</span>
      <span class="bug-badge">BUG</span>
    </div>`).join('');
}
function toggleBugGuess(idx){
  const el=document.getElementById('bhline'+idx);
  const i=bhGuesses.indexOf(idx);
  if(i>=0){bhGuesses.splice(i,1);el.style.background='';}
  else{bhGuesses.push(idx);el.style.background='rgba(245,146,78,0.1)';el.style.borderLeft='3px solid var(--orange)';}
}
function revealBugs(){
  const hunt=bugHunts[bhIdx];
  let correct=0;
  hunt.lines.forEach((_,i)=>{
    const el=document.getElementById('bhline'+i);
    if(hunt.bugs.includes(i)){el.classList.add('has-bug','revealed');}
    else if(bhGuesses.includes(i)){el.classList.add('no-bug','wrong-guess');}
  });
  bhGuesses.forEach(g=>{if(hunt.bugs.includes(g))correct++;});
  bhFound=correct;
  document.getElementById('bhFound').textContent=correct;
  document.getElementById('bhDiamond').textContent=correct>=hunt.bugs.length?3:0;

  const msgs=Object.entries(hunt.explains).map(([line,exp])=>`Dòng ${parseInt(line)+1}: ${exp}`).join('\n\n');
  const fb=document.getElementById('bhFeedback');
  fb.textContent='🐛 Giải thích:\n'+msgs;fb.style.display='block';
  document.getElementById('bhReveal').style.display='none';
  document.getElementById('bhNext').style.display='block';
  if(correct>=hunt.bugs.length) showToast('🎯 Tìm được tất cả bug! +3💎','gold');
}
function nextBugHunt(){bhIdx++;loadBugHunt();}

// init
updateUI();updateBunnyUI();
switchBunnyTab('skin');
