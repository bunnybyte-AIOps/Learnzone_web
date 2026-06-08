// js/ai-chat.js — LearnBot AI Chatbot

let aiOpen = false;
let aiTyping = false;
let aiHistory = [];
let mainWidthPct = 58;

const AI_SYSTEM = `Bạn là LearnBot – trợ lý AI học tập thông minh của LearnZone, nền tảng học lập trình, thiết kế và công nghệ hàng đầu Việt Nam.

PHONG CÁCH:
- Thân thiện như người bạn học cùng, không cứng nhắc
- Dùng tiếng Việt tự nhiên, giải thích rõ ràng từng bước
- Thêm ví dụ thực tế, code demo khi cần thiết
- Khuyến khích và động viên học viên
- Trả lời súc tích, đủ ý (không quá ngắn cũng không quá dài)
- Code block dùng \`\`\`language ... \`\`\`

BẠN GIỎI: JavaScript, Python, HTML/CSS, React, Node.js, Data Science, UI/UX, lộ trình học tập, debug lỗi, giải thích thuật toán, review code, tư vấn kỹ năng công nghệ.`;

// URL API cho AI. Khuyến nghị: cấu hình một proxy server-side tại '/api/ai'
// để không lộ API key trong mã client. Nếu muốn gọi trực tiếp, set
// `window.AI_API_URL = 'https://api.anthropic.com/v1/messages'` trong trang
// (và quản lý API key phía server).
const AI_API_URL = window.AI_API_URL || '/api/ai';
function toggleAIChat() {
  aiOpen = !aiOpen;
  const btn = document.getElementById('aiToggleBtn');
  document.body.classList.toggle('ai-open', aiOpen);

  if (aiOpen) {
    btn.innerHTML = '✕<span class="ai-fab-tooltip">Đóng</span>';
    btn.classList.add('active');
    document.body.style.setProperty('--ai-panel-w', (100 - mainWidthPct) + '%');
    if (aiHistory.length === 0) setTimeout(sendWelcome, 350);
    setTimeout(() => document.getElementById('aiInput')?.focus(), 400);
  } else {
    btn.innerHTML = '🤖<span class="ai-fab-tooltip">AI Học tập</span>';
    btn.classList.remove('active');
  }
}

function sendWelcome() {
  const h = new Date().getHours();
  const greet = h < 12 ? 'Chào buổi sáng ☀️' : h < 18 ? 'Chào buổi chiều 🌤️' : 'Chào buổi tối 🌙';
  addBotMsg(`${greet} Mình là **LearnBot** – AI trợ lý học tập của LearnZone! 🤖\n\nMình có thể giúp bạn:\n• 💻 Giải thích khái niệm & debug code\n• 📚 Giải bài tập lập trình từng bước\n• 🗺️ Tư vấn lộ trình học phù hợp\n• 🔍 Review & cải thiện code của bạn\n• ⚡ Giải thích lỗi & cách fix\n\nBạn đang gặp khó khăn gì? Cứ hỏi mình nhé! 🚀`);
}

function addBotMsg(text) {
  const el = document.createElement('div');
  el.className = 'ai-msg bot';
  el.innerHTML = `<div class="ai-msg-av">🤖</div><div><div class="ai-bubble">${fmtAI(text)}</div><div class="ai-time">${fmtTime()}</div></div>`;
  document.getElementById('aiMessages').appendChild(el);
  scrollAI();
}

function addUserMsg(text) {
  const av = (currentUser && currentUser.avatar) ? currentUser.avatar : '👤';
  const el = document.createElement('div');
  el.className = 'ai-msg user';
  el.innerHTML = `<div class="ai-msg-av">${av}</div><div><div class="ai-bubble">${escHtml(text)}</div><div class="ai-time">${fmtTime()}</div></div>`;
  document.getElementById('aiMessages').appendChild(el);
  scrollAI();
}

function showTyping() {
  const el = document.createElement('div');
  el.className = 'ai-msg bot'; el.id = 'aiTypingEl';
  el.innerHTML = `<div class="ai-msg-av">🤖</div><div><div class="ai-bubble" style="padding:11px 14px"><div class="ai-typing"><span></span><span></span><span></span></div></div></div>`;
  document.getElementById('aiMessages').appendChild(el);
  scrollAI();
}

function hideTyping() {
  document.getElementById('aiTypingEl')?.remove();
}

async function sendAIMsg() {
  const inp = document.getElementById('aiInput');
  const text = inp.value.trim();
  if (!text || aiTyping) return;
  inp.value = ''; inp.style.height = '20px';
  addUserMsg(text);
  aiHistory.push({ role: 'user', content: text });
  aiTyping = true;
  document.getElementById('aiSendBtn').disabled = true;
  showTyping();

  console.log('🚀 [AI-DEBUG] Bắt đầu gửi tin nhắn...');
  console.log('📍 AI_API_URL:', AI_API_URL);
  console.log('🌐 Online status:', navigator.onLine);

  try {
    if (!navigator.onLine) {
      console.error('❌ [ERROR] OFFLINE: Không có kết nối mạng!');
      throw new Error('offline');
    }
    console.log('✅ Kết nối mạng OK');

    console.log('📤 POST đến:', AI_API_URL);
    console.log('📊 Payload:', { model: 'claude-sonnet-4-20250514', messages: aiHistory.slice(-12).length + ' messages' });
    
    const res = await fetch(AI_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: AI_SYSTEM,
        messages: aiHistory.slice(-12)
      })
    });

    console.log('📥 Response status:', res.status, res.statusText);

    // Đọc response body CHỈ 1 LẦN
    const responseText = await res.text();

    if (!res.ok) {
      console.error(`❌ [ERROR-${res.status}] HTTP Error:`, responseText.substring(0, 200));
      
      if (res.status === 405) {
        console.error('🔴 [ERROR-405] METHOD NOT ALLOWED - Server không support POST requests');
        console.error('💡 Giải pháp: Proxy server không chạy hoặc AI_API_URL sai');
      } else if (res.status === 401 || res.status === 403) {
        console.error('🔴 [ERROR-AUTH] Unauthorized/Forbidden - API key sai hoặc hết hạn');
      } else if (res.status === 429) {
        console.error('🔴 [ERROR-RATE] Rate limit exceeded - Quá nhiều requests');
      }
      
      throw new Error(`HTTP ${res.status}: ${responseText}`);
    }
    console.log('✅ HTTP response OK');

    // Parse JSON từ text (không đọc lại body)
    let data;
    try {
      data = JSON.parse(responseText);
    } catch (parseErr) {
      console.error('❌ [ERROR-PARSE] Invalid JSON response:', responseText.substring(0, 200));
      throw new Error('Invalid JSON response from API');
    }
    
    console.log('📦 Response data:', data);
    
    const reply = data.content?.[0]?.text || data.answer || '';
    
    if (!reply || reply.length === 0) {
      console.error('❌ [ERROR-PARSE] Không thể parse response từ AI API');
      console.error('   Response format không nhận diện. Dự kiến Claude hoặc Gemini format');
      console.log('   Raw response:', responseText.substring(0, 300));
      throw new Error('Empty response from AI API');
    }
    
    console.log('✅ Reply nhận được:', reply.substring(0, 100) + '...');
    aiHistory.push({ role: 'assistant', content: reply });
    hideTyping();
    addBotMsg(reply);
    if (currentUser) { currentUser.xp += 5; updateNavAuth(); }
    console.log('✅ [SUCCESS] Tin nhắn đã xử lý xong!');
  } catch(e) {
    hideTyping();
    console.error('🔴 [CATCH-ERROR]', e);
    console.error('📋 Error stack:', e.stack);
    
    if (e.message === 'offline') {
      console.error('❌ [ERROR-OFFLINE] Mạng ngoài lại!');
      addBotMsg('⚠️ Không có kết nối mạng. Vui lòng kiểm tra Internet và thử lại.');
    } else if (e.message && e.message.startsWith('HTTP')) {
      console.error('❌ [ERROR-HTTP] ', e.message);
      const msg = '⚠️ Lỗi từ server AI: ' + e.message;
      if (e.message.includes('405')) {
        console.error('🔴 [ERROR-405] METHOD NOT ALLOWED');
        console.error('💡 FIX: Kiểm tra - Proxy server có chạy không? AI_API_URL đúng không?');
        addBotMsg(msg + '\n\n🔴 **HTTP 405 - METHOD NOT ALLOWED**\nServer tĩnh không hỗ trợ POST requests.\n\n💡 **Giải pháp:**\n' +
          '1. Chạy proxy server: `node server/proxy-example.js` hoặc `node server/gemini-proxy.js`\n' +
          '2. Xem lại .env có API key không\n' +
          '3. Mở DevTools (F12) → Console để xem chi tiết lỗi'
        );
      } else if (e.message.includes('401') || e.message.includes('403')) {
        console.error('🔴 [ERROR-AUTH] API Key sai/hết hạn');
        addBotMsg('⚠️ Lỗi xác thực: ' + msg + '\n\n💡 Kiểm tra API key trong .env file của proxy server');
      } else if (e.message.includes('429')) {
        console.error('🔴 [ERROR-RATE] Quá nhiều requests');
        addBotMsg('⚠️ ' + msg + '\n\n💡 Bạn gửi quá nhiều tin nhắn. Hãy đợi một chút rồi thử lại');
      } else {
        console.error('⚠️ [ERROR-OTHER]', e.message);
        addBotMsg(msg);
      }
    } else if (e.message && e.message.includes('cors')) {
      console.error('❌ [ERROR-CORS] CORS policy vi phạm');
      addBotMsg('⚠️ Lỗi CORS: Proxy server không hỗ trợ cross-origin requests.\n\n💡 Kiểm tra proxy có `cors()` middleware không');
    } else {
      console.error('❌ [ERROR-UNKNOWN] Lỗi không xác định:', e.message);
      addBotMsg('⚠️ Lỗi kết nối. Kiểm tra mạng và DevTools Console (F12) để xem chi tiết!');
    }
  }

  aiTyping = false;
  document.getElementById('aiSendBtn').disabled = false;
}

function sendChip(text) {
  document.getElementById('aiInput').value = text;
  sendAIMsg();
}

function clearAIChat() {
  aiHistory = [];
  document.getElementById('aiMessages').innerHTML = '';
  sendWelcome();
}

function scrollAI() {
  const el = document.getElementById('aiMessages');
  if (el) setTimeout(() => el.scrollTop = el.scrollHeight, 50);
}

function fmtTime() {
  const n = new Date();
  return `${String(n.getHours()).padStart(2,'0')}:${String(n.getMinutes()).padStart(2,'0')}`;
}

function fmtAI(t) {
  t = t.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/```(\w*)\n?([\s\S]*?)```/g, (_, l, c) => `<div class="ai-code">${escHtml(c.trim())}</div>`);
  t = t.replace(/`([^`\n]+)`/g, '<code style="background:var(--surface3);padding:1px 5px;border-radius:4px;font-size:0.82em;font-family:monospace">$1</code>');
  t = t.replace(/^• (.+)$/gm, '<div style="display:flex;gap:5px;margin:2px 0"><span style="color:var(--accent)">•</span><span>$1</span></div>');
  t = t.replace(/\n/g, '<br>');
  return t;
}

function escHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// Textarea auto-resize + Enter key
document.getElementById('aiInput').addEventListener('input', function() {
  this.style.height = '20px';
  this.style.height = Math.min(this.scrollHeight, 110) + 'px';
});
document.getElementById('aiInput').addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendAIMsg(); }
});

// Resizer drag
(function initResizer() {
  const r = document.getElementById('chatResizer');
  let drag = false, sx = 0, sw = 0;
  r.addEventListener('mousedown', e => {
    drag = true; sx = e.clientX; sw = mainWidthPct;
    r.classList.add('dragging');
    document.body.style.cssText += 'cursor:col-resize;user-select:none';
  });
  document.addEventListener('mousemove', e => {
    if (!drag) return;
    const dx = e.clientX - sx;
    const p = Math.min(75, Math.max(28, sw + dx / window.innerWidth * 100));
    mainWidthPct = p;
    document.body.style.setProperty('--ai-panel-w', (100-p)+'%');
    document.getElementById('mainContent').style.flex = 'none';
    document.getElementById('mainContent').style.width = p + '%';
  });
  document.addEventListener('mouseup', () => {
    if (!drag) return; drag = false;
    r.classList.remove('dragging');
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  });
})();
