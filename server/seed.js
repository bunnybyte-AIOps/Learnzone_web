// server/seed.js — Tạo dữ liệu mẫu cho MongoDB
// Chạy: node server/seed.js

const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/learnzone';

// ── Schemas (copy từ server.js) ───────────────────────────────────────
const userSchema = new mongoose.Schema({
  name: String, email: String, password: String,
  avatar: { type: String, default: '🧑‍💻' },
  xp: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  lastActive: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});
const User       = mongoose.model('User', userSchema);

const enrollmentSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  courseIdx: Number, courseName: String,
  progress: { type: Number, default: 0 },
  enrolled: { type: Boolean, default: true },
  completed: { type: Boolean, default: false },
  enrolledAt: { type: Date, default: Date.now },
});
const Enrollment = mongoose.model('Enrollment', enrollmentSchema);

const noteSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  title: String, content: String, tag: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});
const Note       = mongoose.model('Note', noteSchema);

// ── Demo data ─────────────────────────────────────────────────────────
const demoUsers = [
  { name: 'Admin LearnZone', email: 'admin@learnzone.vn', password: 'admin123', avatar: '👑', xp: 9840, streak: 20 },
  { name: 'Học Viên Demo', email: 'hoc@learnzone.vn', password: 'hocvien', avatar: '🎓', xp: 3200, streak: 5 },
  { name: 'Nguyễn Minh Anh', email: 'demo@learnzone.vn', password: '123456', avatar: '👩‍💻', xp: 2850, streak: 7 },
  { name: 'Trần Bảo Long',   email: 'long@learnzone.vn', password: '123456', avatar: '👨‍🎓', xp: 1920, streak: 3 },
  { name: 'Lê Thu Hà',       email: 'ha@learnzone.vn',   password: '123456', avatar: '👩‍🎨', xp: 1540, streak: 5 },
  { name: 'Phạm Quốc Huy',   email: 'huy@learnzone.vn',  password: '123456', avatar: '🧑‍💻', xp: 1230, streak: 2 },
  { name: 'Vũ Phương Linh',  email: 'linh@learnzone.vn', password: '123456', avatar: '👩‍🏫', xp: 980,  streak: 4 },
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('✅ MongoDB connected');

  // Xoá dữ liệu cũ
  await User.deleteMany({});
  await Enrollment.deleteMany({});
  await Note.deleteMany({});
  console.log('🗑️  Cleared old data');

  // Tạo users
  const createdUsers = [];
  for (const u of demoUsers) {
    const hash = await bcrypt.hash(u.password, 10);
    const user = await User.create({ ...u, password: hash });
    createdUsers.push(user);
    console.log(`  ✅ User: ${u.name} (${u.email})`);
  }

  // Tạo enrollments cho user đầu (demo account)
  const mainUser = createdUsers[0];
  const sampleEnrollments = [
    { courseIdx: 0, courseName: 'Python cơ bản đến nâng cao', progress: 78 },
    { courseIdx: 1, courseName: 'JavaScript Full-Stack', progress: 60 },
    { courseIdx: 5, courseName: 'UI/UX Design hiện đại', progress: 45 },
    { courseIdx: 8, courseName: 'Data Science & Analytics', progress: 20 },
  ];
  for (const e of sampleEnrollments) {
    await Enrollment.create({ userId: mainUser._id, ...e, enrolled: true });
    console.log(`  📚 Enrolled: ${e.courseName} (${e.progress}%)`);
  }

  // Tạo ghi chú mẫu
  const sampleNotes = [
    { title: 'List comprehension trong Python', content: '[x*2 for x in range(10)] — tạo list nhanh chóng không cần vòng lặp.', tag: 'Python' },
    { title: 'useState trong React', content: 'const [count, setCount] = useState(0); — hook quản lý state trong functional component.', tag: 'JavaScript' },
    { title: 'Design System là gì?', content: 'Bộ quy tắc thiết kế nhất quán: colors, typography, components, spacing. Đảm bảo UI đồng bộ toàn sản phẩm.', tag: 'Design' },
    { title: 'SQL JOIN types', content: 'INNER JOIN (giao), LEFT JOIN (trái + giao), RIGHT JOIN (phải + giao), FULL OUTER JOIN (tất cả).', tag: 'Data' },
  ];
  for (const n of sampleNotes) {
    await Note.create({ userId: mainUser._id, ...n });
    console.log(`  📝 Note: ${n.title}`);
  }

  console.log('\n🎉 Seed xong! Demo accounts:');
  demoUsers.forEach(u => console.log(`   📧 ${u.email}  🔑 ${u.password}`));
  console.log('\n💡 Chạy server: node server/server.js\n');
  await mongoose.disconnect();
}

seed().catch(err => { console.error('❌ Seed error:', err); process.exit(1); });
