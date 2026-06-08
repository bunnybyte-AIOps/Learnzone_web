// data/leaderboard.js — Leaderboard data + user state

const DEMO_USERS = [
  {email:'admin@learnzone.vn', password:'admin123', name:'Admin LearnZone', avatar:'👑', xp:9840},
  {email:'hoc@learnzone.vn', password:'hocvien', name:'Học Viên Demo', avatar:'🎓', xp:3200},
];

let currentUser = null;
let savedCourses = new Set();
let enrolledCourses = new Set();
let quizHistory = [];
let notes = [
  {id:1, title:'Array methods trong JavaScript', content:'map(), filter(), reduce() – ba phương thức quan trọng nhất khi làm việc với mảng.', tag:'JavaScript', time:'10:30 - 07/03/2025'},
  {id:2, title:'Flexbox cơ bản', content:'display:flex; justify-content; align-items – bộ ba giúp căn chỉnh layout dễ dàng.', tag:'Design', time:'09:15 - 07/03/2025'},
];
let noteIdCounter = 3;
let activeFilter = 'Tất cả';
let activeLbTab = 'week';
let currentCourseIdx = null;
let activeQuizCat = 'JavaScript';
let qIndex = 0, qScore = 0, answered = false, qTimerInterval = null, qTimeLeft = 30;

let lbData = {
  week: [
    {rank:1, avatar:'🦁', name:'Nguyễn Minh Anh', sub:'120 bài hoàn thành', xp:9840, streak:'🔥 14 ngày'},
    {rank:2, avatar:'🐼', name:'Trần Bảo Châu', sub:'98 bài hoàn thành', xp:8220, streak:'🔥 9 ngày'},
    {rank:3, avatar:'🦊', name:'Lê Thanh Tùng', sub:'87 bài hoàn thành', xp:7650, streak:'🔥 7 ngày'},
    {rank:4, avatar:'🐸', name:'Phạm Hồng Nhung', sub:'76 bài hoàn thành', xp:6430, streak:'🔥 5 ngày'},
    {rank:5, avatar:'🦄', name:'Hoàng Đức Minh', sub:'64 bài hoàn thành', xp:5890, streak:'🔥 3 ngày'},
  ],
  month: [
    {rank:1, avatar:'🐉', name:'Vũ Thị Lan', sub:'310 bài hoàn thành', xp:28400, streak:'🔥 30 ngày'},
    {rank:2, avatar:'🦁', name:'Nguyễn Minh Anh', sub:'280 bài hoàn thành', xp:24100, streak:'🔥 28 ngày'},
    {rank:3, avatar:'🐯', name:'Đặng Quốc Hùng', sub:'220 bài hoàn thành', xp:19800, streak:'🔥 22 ngày'},
  ],
  all: [
    {rank:1, avatar:'🌟', name:'Trần Thị Mai', sub:'1,240 bài hoàn thành', xp:142000, streak:'🏆 MVP'},
    {rank:2, avatar:'🐉', name:'Vũ Thị Lan', sub:'980 bài hoàn thành', xp:115000, streak:'🏆 Top 2'},
    {rank:3, avatar:'🦁', name:'Nguyễn Minh Anh', sub:'760 bài hoàn thành', xp:89000, streak:'🏆 Top 3'},
    {rank:4, avatar:'🦊', name:'Lê Thanh Tùng', sub:'640 bài hoàn thành', xp:74000, streak:''},
  ],
};
