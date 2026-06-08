// server/server.js — LearnZone v3 Backend (MongoDB + Express)
// Tích hợp: Auth, Progress, Notes, Leaderboard, AI Proxy
//
// Setup:
//   1. npm install
//   2. Tạo .env (xem .env.example)
//   3. node server.js

const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const path     = require('path');
require('dotenv').config();
// Polyfill fetch cho Node < 18
const fetch = globalThis.fetch || require('node-fetch');

const app  = express();
const PORT = process.env.PORT || 3000;
const BASE_URL = (process.env.BASE_URL || `http://localhost:${PORT}`).replace(/\/+$/, '');
const GMAIL_USER = process.env.GMAIL_USER || '';
const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD || '';

const mailTransporter = (GMAIL_USER && GMAIL_APP_PASSWORD) ? nodemailer.createTransport({
  service: 'gmail',
  auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD }
}) : null;

async function sendResetEmail(user, token) {
  if (!mailTransporter) throw new Error('Gmail chưa được cấu hình. Thiết lập GMAIL_USER và GMAIL_APP_PASSWORD trong .env');
  const resetLink = `${BASE_URL}/reset-password.html?token=${encodeURIComponent(token)}`;
  const html = `
    <div style="font-family:Arial,sans-serif;color:#111;line-height:1.5">
      <h2>LearnZone — Đặt lại mật khẩu</h2>
      <p>Xin chào ${user.name || 'bạn'},</p>
      <p>Bạn hoặc ai đó đã yêu cầu đặt lại mật khẩu cho tài khoản LearnZone này.</p>
      <p>Nhấn nút bên dưới để tạo mật khẩu mới:</p>
      <p><a href="${resetLink}" style="display:inline-block;padding:12px 22px;background:#6c63ff;color:#fff;text-decoration:none;border-radius:8px">Đặt lại mật khẩu</a></p>
      <p>Nếu bạn không yêu cầu điều này, bạn có thể bỏ qua email này.</p>
      <p style="font-size:0.9rem;color:#666">Link sẽ hết hạn sau 1 giờ.</p>
    </div>`;

  await mailTransporter.sendMail({
    from: `LearnZone <${GMAIL_USER}>`,
    to: user.email,
    subject: '[LearnZone] Yêu cầu đặt lại mật khẩu',
    html
  });
}


// ── Middleware ────────────────────────────────────────────────────────
app.use(cors({ origin: '*', credentials: true }));
app.use(express.json({ limit: '2mb' }));
// Serve frontend tĩnh (khi để index.html cùng thư mục cha)
app.use(express.static(path.join(__dirname, '..')));

// ── Kết nối MongoDB ───────────────────────────────────────────────────
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/learnzone';
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB connected:', MONGO_URI))
  .catch(err => { console.error('❌ MongoDB error:', err.message); process.exit(1); });

// ════════════════════════════════════════════════════════════════════
// SCHEMAS & MODELS
// ════════════════════════════════════════════════════════════════════

// ── User ─────────────────────────────────────────────────────────────
const userSchema = new mongoose.Schema({
  name:       { type: String, required: true, trim: true },
  email:      { type: String, required: true, unique: true, lowercase: true, trim: true },
  password:   { type: String, required: true },
  avatar:     { type: String, default: '🧑‍💻' },
  xp:         { type: Number, default: 0 },
  streak:     { type: Number, default: 0 },
  lastActive: { type: Date, default: Date.now },
  createdAt:  { type: Date, default: Date.now },
}, { versionKey: false });

userSchema.pre('save', async function(next) {
  if (this.isModified('password'))
    this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function(plain) {
  return bcrypt.compare(plain, this.password);
};

const User = mongoose.model('User', userSchema);

// ── Enrollment (tiến độ học) ──────────────────────────────────────────
const enrollmentSchema = new mongoose.Schema({
  userId:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  courseIdx:  { type: Number, required: true },   // index trong courses[]
  courseName: { type: String },
  progress:   { type: Number, default: 0, min: 0, max: 100 },
  enrolled:   { type: Boolean, default: true },
  completed:  { type: Boolean, default: false },
  enrolledAt: { type: Date, default: Date.now },
  updatedAt:  { type: Date, default: Date.now },
}, { versionKey: false });

enrollmentSchema.index({ userId: 1, courseIdx: 1 }, { unique: true });
const Enrollment = mongoose.model('Enrollment', enrollmentSchema);

// ── Note ─────────────────────────────────────────────────────────────
const noteSchema = new mongoose.Schema({
  userId:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title:     { type: String, required: true, trim: true },
  content:   { type: String, default: '' },
  tag:       { type: String, default: 'Chung' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
}, { versionKey: false });

const Note = mongoose.model('Note', noteSchema);

// ── XP Log (lịch sử XP cho leaderboard) ─────────────────────────────
const xpLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  reason: { type: String, default: 'action' },
  at:     { type: Date, default: Date.now },
}, { versionKey: false });

const XpLog = mongoose.model('XpLog', xpLogSchema);

// ════════════════════════════════════════════════════════════════════
// JWT MIDDLEWARE
// ════════════════════════════════════════════════════════════════════
const JWT_SECRET = process.env.JWT_SECRET || 'learnzone_secret_change_in_production';

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer '))
    return res.status(401).json({ error: 'Chưa đăng nhập' });
  try {
    req.user = jwt.verify(auth.slice(7), JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Token không hợp lệ hoặc đã hết hạn' });
  }
}

function makeToken(user) {
  return jwt.sign({ id: user._id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '30d' });
}

// ════════════════════════════════════════════════════════════════════
// AUTH ROUTES  /api/auth/*
// ════════════════════════════════════════════════════════════════════

// POST /api/auth/register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, avatar } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ error: 'Vui lòng điền đầy đủ thông tin' });
    if (password.length < 6)
      return res.status(400).json({ error: 'Mật khẩu tối thiểu 6 ký tự' });

    const exists = await User.findOne({ email });
    if (exists)
      return res.status(409).json({ error: 'Email đã được đăng ký' });

    const user = await User.create({ name, email, password, avatar: avatar || '🧑‍💻', xp: 100 });
    await XpLog.create({ userId: user._id, amount: 100, reason: 'register' });

    const token = makeToken(user);
    res.status(201).json({
      token,
      user: { id: user._id, name: user.name, email: user.email, avatar: user.avatar, xp: user.xp, streak: user.streak }
    });
  } catch (err) {
    console.error('Register error:', err.message);
    res.status(500).json({ error: 'Lỗi server: ' + err.message });
  }
});

// POST /api/auth/login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: 'Vui lòng nhập email và mật khẩu' });

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ error: 'Email hoặc mật khẩu không đúng' });

    // Cập nhật streak
    const now = new Date();
    const lastActive = new Date(user.lastActive);
    const diffDays = Math.floor((now - lastActive) / 86400000);
    if (diffDays === 1) user.streak += 1;
    else if (diffDays > 1) user.streak = 1;
    user.lastActive = now;
    await user.save();

    const token = makeToken(user);
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, avatar: user.avatar, xp: user.xp, streak: user.streak }
    });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ error: 'Lỗi server: ' + err.message });
  }
});

// POST /api/auth/request-reset — yêu cầu gửi link đặt lại mật khẩu
app.post('/api/auth/request-reset', async (req, res) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    if (!email) return res.status(400).json({ error: 'Vui lòng nhập email' });

    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ message: 'Nếu email tồn tại, link reset đã được gửi.' });
    }

    const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });
    await sendResetEmail(user, token);
    res.json({ message: 'Nếu email tồn tại, link reset đã được gửi.' });
  } catch (err) {
    console.error('Request reset error:', err.message);
    res.status(500).json({ error: 'Không thể gửi email reset. ' + err.message });
  }
});

// GET /api/auth/verify-reset-token — kiểm tra token reset password
app.get('/api/auth/verify-reset-token', async (req, res) => {
  const token = req.query.token;
  if (!token) return res.json({ valid: false });
  try {
    jwt.verify(token, JWT_SECRET);
    res.json({ valid: true });
  } catch {
    res.json({ valid: false });
  }
});

// POST /api/auth/reset-password — đặt lại mật khẩu bằng token
app.post('/api/auth/reset-password', async (req, res) => {
  try {
    const { token, password } = req.body;
    if (!token || !password) return res.status(400).json({ error: 'Thiếu token hoặc mật khẩu' });
    if (password.length < 6) return res.status(400).json({ error: 'Mật khẩu tối thiểu 6 ký tự' });

    const payload = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(payload.id);
    if (!user) return res.status(404).json({ error: 'Tài khoản không tồn tại' });

    user.password = password;
    await user.save();
    res.json({ message: 'Mật khẩu đã được đặt lại' });
  } catch (err) {
    console.error('Reset password error:', err.message);
    if (err.name === 'TokenExpiredError') return res.status(400).json({ error: 'Token đã hết hạn' });
    res.status(400).json({ error: 'Token không hợp lệ hoặc đã hết hạn' });
  }
});

// GET /api/auth/me  — lấy thông tin user hiện tại
app.get('/api/auth/me', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ error: 'User không tồn tại' });
    res.json({ user: { id: user._id, name: user.name, email: user.email, avatar: user.avatar, xp: user.xp, streak: user.streak } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/auth/profile — cập nhật avatar
app.patch('/api/auth/profile', authMiddleware, async (req, res) => {
  try {
    const { avatar, name } = req.body;
    const update = {};
    if (avatar) update.avatar = avatar;
    if (name)   update.name   = name;
    const user = await User.findByIdAndUpdate(req.user.id, update, { new: true }).select('-password');
    res.json({ user: { id: user._id, name: user.name, email: user.email, avatar: user.avatar, xp: user.xp, streak: user.streak } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ════════════════════════════════════════════════════════════════════
// ENROLLMENT ROUTES  /api/enrollments/*
// ════════════════════════════════════════════════════════════════════

// GET /api/enrollments — lấy tất cả khoá đã đăng ký
app.get('/api/enrollments', authMiddleware, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ userId: req.user.id, enrolled: true });
    res.json({ enrollments });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/enrollments/:courseIdx — đăng ký / huỷ đăng ký khoá học
app.post('/api/enrollments/:courseIdx', authMiddleware, async (req, res) => {
  try {
    const courseIdx  = parseInt(req.params.courseIdx);
    const courseName = req.body.courseName || '';

    let enrollment = await Enrollment.findOne({ userId: req.user.id, courseIdx });
    if (enrollment) {
      // Toggle
      enrollment.enrolled  = !enrollment.enrolled;
      enrollment.updatedAt = new Date();
      await enrollment.save();

      // XP: +50 khi đăng ký, -50 khi huỷ
      const xpDelta = enrollment.enrolled ? 50 : -50;
      await User.findByIdAndUpdate(req.user.id, { $inc: { xp: xpDelta } });
      if (enrollment.enrolled)
        await XpLog.create({ userId: req.user.id, amount: 50, reason: `enroll_${courseIdx}` });

      return res.json({ enrollment, enrolled: enrollment.enrolled });
    }

    // Tạo mới
    enrollment = await Enrollment.create({ userId: req.user.id, courseIdx, courseName, enrolled: true });
    await User.findByIdAndUpdate(req.user.id, { $inc: { xp: 50 } });
    await XpLog.create({ userId: req.user.id, amount: 50, reason: `enroll_${courseIdx}` });
    res.status(201).json({ enrollment, enrolled: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/enrollments/:courseIdx/progress — cập nhật tiến độ
app.patch('/api/enrollments/:courseIdx/progress', authMiddleware, async (req, res) => {
  try {
    const courseIdx = parseInt(req.params.courseIdx);
    const { progress } = req.body;
    if (progress === undefined || progress < 0 || progress > 100)
      return res.status(400).json({ error: 'progress phải từ 0-100' });

    const enrollment = await Enrollment.findOneAndUpdate(
      { userId: req.user.id, courseIdx },
      { progress, completed: progress >= 100, updatedAt: new Date() },
      { new: true, upsert: true }
    );

    // Thưởng XP khi hoàn thành
    if (progress >= 100) {
      const prev = await Enrollment.findOne({ userId: req.user.id, courseIdx, completed: true });
      if (!prev) {
        await User.findByIdAndUpdate(req.user.id, { $inc: { xp: 500 } });
        await XpLog.create({ userId: req.user.id, amount: 500, reason: `complete_${courseIdx}` });
      }
    }

    res.json({ enrollment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ════════════════════════════════════════════════════════════════════
// NOTES ROUTES  /api/notes/*
// ════════════════════════════════════════════════════════════════════

// GET /api/notes
app.get('/api/notes', authMiddleware, async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user.id }).sort({ updatedAt: -1 });
    res.json({ notes });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/notes
app.post('/api/notes', authMiddleware, async (req, res) => {
  try {
    const { title, content, tag } = req.body;
    if (!title) return res.status(400).json({ error: 'Tiêu đề không được để trống' });
    const note = await Note.create({ userId: req.user.id, title, content: content || '', tag: tag || 'Chung' });
    // XP nhỏ khi tạo ghi chú
    await User.findByIdAndUpdate(req.user.id, { $inc: { xp: 10 } });
    res.status(201).json({ note });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/notes/:id
app.patch('/api/notes/:id', authMiddleware, async (req, res) => {
  try {
    const { title, content, tag } = req.body;
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { title, content, tag, updatedAt: new Date() },
      { new: true }
    );
    if (!note) return res.status(404).json({ error: 'Ghi chú không tìm thấy' });
    res.json({ note });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/notes/:id
app.delete('/api/notes/:id', authMiddleware, async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!note) return res.status(404).json({ error: 'Ghi chú không tìm thấy' });
    res.json({ message: 'Đã xoá ghi chú' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ════════════════════════════════════════════════════════════════════
// LEADERBOARD ROUTE  /api/leaderboard
// ════════════════════════════════════════════════════════════════════

// GET /api/leaderboard — top 10 theo XP
app.get('/api/leaderboard', async (req, res) => {
  try {
    const top = await User.find({})
      .select('name avatar xp streak')
      .sort({ xp: -1 })
      .limit(10);
    res.json({ leaderboard: top });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ════════════════════════════════════════════════════════════════════
// AI PROXY ROUTE  /api/ai  (giữ nguyên từ groq-proxy)
// ════════════════════════════════════════════════════════════════════
const GROQ_KEY  = process.env.GROQ_API_KEY;
const AI_MODEL  = 'llama-3.1-8b-instant';

app.post('/api/ai', async (req, res) => {
  if (!GROQ_KEY) return res.status(500).json({ error: 'GROQ_API_KEY chưa set' });
  try {
    const body = req.body || {};
    const messages = (body.messages || []).map(m => ({ role: m.role, content: m.content }));
    if (body.system) messages.unshift({ role: 'system', content: body.system });

    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${GROQ_KEY}` },
      body: JSON.stringify({ model: AI_MODEL, messages, max_tokens: body.max_tokens || 1000, temperature: 0.7 })
    });
    const data = await r.json();
    const reply = data.choices?.[0]?.message?.content || '';
    res.status(r.status).json({ content: [{ type: 'text', text: reply }] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Health check ──────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    time: new Date().toISOString()
  });
});

// ── 404 fallback cho SPA ──────────────────────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// ── Start ─────────────────────────────────────────────────────────────
const desiredPort = parseInt(PORT, 10) || 3000;
const maxPort = desiredPort + 10;

function startServer(port) {
  const server = app.listen(port, () => {
    console.log('\n🚀 ══════════ LEARNZONE v3 SERVER ══════════');
    console.log(`📍 URL:      http://localhost:${port}`);
    console.log(`🗄️  MongoDB:  ${MONGO_URI}`);
    console.log(`🤖 AI Model: ${AI_MODEL}`);
    console.log(`🔑 Groq Key: ${GROQ_KEY ? '✅ SET' : '❌ NOT SET'}`);
    console.log('════════════════════════════════════════════\n');
  });

  server.on('error', err => {
    if (err.code === 'EADDRINUSE') {
      if (port < maxPort) {
        console.warn(`\n⚠️ Port ${port} đang bị chiếm, thử port ${port + 1}...`);
        startServer(port + 1);
        return;
      }
      console.error(`\n❌ Port ${port} bị chiếm. Không tìm được port trống trong khoảng ${desiredPort}-${maxPort}.`);
    } else {
      console.error('Server error:', err);
    }
    process.exit(1);
  });
}

startServer(desiredPort);
