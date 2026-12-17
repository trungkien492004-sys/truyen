const express = require('express');
const compression = require('compression');
const cookieSession = require('cookie-session');
const path = require('path');
const cookieParser = require('cookie-parser');
const passport = require('./config/passport');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình View Engine là EJS
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middleware xử lý dữ liệu đầu vào (Tăng giới hạn lên 50mb để nhận nội dung truyện lớn từ client)
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cookieParser());

// Cấu hình trust proxy để Express nhận biết HTTPS đứng sau proxy của Vercel
app.set('trust proxy', 1);

// Cấu hình Cookie-Session thay thế cho Express-Session để hoạt động stateless trên Vercel Serverless
// Cung cấp thời hạn 90 ngày (Remember-me dài hạn) và danh sách fallback keys ổn định
app.use(cookieSession({
  name: 'session',
  keys: [
    process.env.SESSION_SECRET || 'truyen_psi_secret_session_key_2026_fixed',
    'session_secret_fallback_key',
    'a_very_secret_key_change_me_in_production'
  ],
  maxAge: 90 * 24 * 60 * 60 * 1000, // Cookie duy trì đăng nhập trong 90 ngày
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  httpOnly: true
}));

// Cơ chế Sliding Session: Tự động gia hạn hạn dùng cookie thêm 90 ngày mỗi khi người dùng truy cập web
// Đồng thời tự động dọn dẹp session.readings để cookie luôn gọn nhẹ (< 500 bytes), ngăn chặn lỗi tràn 4KB của trình duyệt làm mất session
app.use((req, res, next) => {
  if (req.session) {
    if (req.session.passport) {
      req.session._lastActive = Date.now();
    }
    if (req.session.readings) {
      const keys = Object.keys(req.session.readings);
      if (keys.length > 3) {
        keys.slice(0, keys.length - 3).forEach(k => delete req.session.readings[k]);
      }
    }
  }
  next();
});

// Middleware vá lỗi tương thích giữa passport v0.6+ và cookie-session (do cookie-session không có hàm regenerate và save)
app.use((req, res, next) => {
  if (req.session && !req.session.regenerate) {
    req.session.regenerate = (cb) => cb();
  }
  if (req.session && !req.session.save) {
    req.session.save = (cb) => cb();
  }
  next();
});

// Khởi tạo Passport
app.use(passport.initialize());
app.use(passport.session());

// Kích hoạt nén gzip/brotli để tối ưu tốc độ load
app.use(compression());

// Cấu hình thư mục chứa file tĩnh (public)
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '1d' }));



// Global Helper for EJS
app.locals.getTitleRarityClass = (val) => {
    if (!val) return 'game-title-default';
    const v = val.toLowerCase();

    // Ưu tiên tuyệt đối: "Thiên Đạo Quản Trị" (huy hiệu admin cấp cao nhất) phải được kiểm tra
    // TRƯỚC MỌI dòng khác - nếu không, dòng match chung chung "admin/quản trị" bên dưới sẽ
    // bắt trước và trả về game-title-mythic thay vì game-title-admin-god (bug đã xảy ra thực tế).
    if (v.includes('thiên đạo quản trị')) return 'game-title-transcendent game-title-admin-god';

    if (v.includes('admin') || v.includes('quản trị')) return 'game-title-mythic';
    if (v.includes('long') || v.includes('rồng') || v.includes('dragon')) return 'game-title-dragon';
    if (v.includes('kiếm') || v.includes('sword') || v.includes('độc cô')) return 'game-title-sword';
    if (v.includes('ma') || v.includes('quỷ') || v.includes('demon')) return 'game-title-demon';
    if (v.includes('thiên') || v.includes('angel') || v.includes('thần') || v.includes('tiên') || v.includes('sứ')) return 'game-title-angel';
    if (v.includes('thần thoại') || v.includes('vô cực') || v.includes('đế') || v.includes('hoàng') || v.includes('chúa') || v.includes('tôn')) return 'game-title-mythic';
    if (v.includes('cyber') || v.includes('máy') || v.includes('đọc') || v.includes('sách')) return 'game-title-cyber';
    if (v.includes('tinh hà') || v.includes('vũ trụ') || v.includes('galaxy') || v.includes('sao')) return 'game-title-galaxy';
    if (v.includes('hoa') || v.includes('sakura') || v.includes('đào')) return 'game-title-sakura';
    if (v.includes('noel') || v.includes('giáng sinh') || v.includes('tuyết')) return 'game-title-noel';
    if (v.includes('halloween') || v.includes('bí ngô') || v.includes('ma cà rồng')) return 'game-title-halloween';

    // Badges mới
    if (v.includes('tân binh')) return 'game-title-common';
    if (v.includes('hiệp khách')) return 'game-title-rare';
    if (v.includes('tiên nhân') || v.includes('ma đạo')) return 'game-title-epic';
    if (v.includes('kiếm tôn')) return 'game-title-legendary game-title-swordmaster';
    if (v.includes('long vương')) return 'game-title-legendary game-title-dragonking';
    if (v.includes('sáng thế')) return 'game-title-mythic game-title-creator';
    if (v.includes('hỗn độn')) return 'game-title-mythic game-title-chaos';
    if (v.includes('vô cực')) return 'game-title-transcendent game-title-infinity';
    if (v.includes('thiên đạo quản trị') || v.includes('admin')) return 'game-title-transcendent game-title-admin-god';

    return 'game-title-default';
};

app.locals.getStarsByChapters = (chaptersRead) => {
    // Logic: Dựa vào số chương đọc để trả về số sao tương ứng (1 đến 5 sao)
    // Rank 1 (Mới Nhú/Xuất Sớm): 1 sao
    // Rank 2: 2 sao
    // Rank 3: 3 sao
    // Rank 4: 4 sao
    // Rank 5 & 6: 5 sao
    const count = parseInt(chaptersRead) || 0;
    
    if (count >= 1000) return '⭐⭐⭐⭐⭐'; // Huyền thoại / Vua
    if (count >= 500) return '⭐⭐⭐⭐';  // Cao thủ
    if (count >= 100) return '⭐⭐⭐';    // Thầy
    if (count >= 50) return '⭐⭐';      // Nhập môn
    return '⭐';                        // Xuất sớm / Người mới
};

// ─── DEFAULT LOCALS ───────────────────────────────────────────────────────────
// Đặt giá trị mặc định cho mọi biến dùng trong home.ejs / layout.
// Mỗi route có thể ghi đè bằng cách truyền giá trị thật vào res.render().
// Nếu thiếu middleware này, bất kỳ route nào quên khai báo biến sẽ khiến EJS
// crash với lỗi "Cannot read property 'length' of undefined".
app.use((req, res, next) => {
  // BXH tổng hợp (tất cả loại)
  res.locals.topDaily        = [];
  res.locals.topWeekly       = [];
  res.locals.topMonthly      = [];
  res.locals.topYearly       = [];
  res.locals.topRated        = [];
  res.locals.topBookmarks    = [];
  // BXH truyện tranh
  res.locals.topComicDaily   = [];
  res.locals.topComicWeekly  = [];
  res.locals.topComicMonthly = [];
  res.locals.topComicRated   = [];
  res.locals.topComicBookmarks = [];
  res.locals.topComicAlltime = [];
  // BXH truyện chữ
  res.locals.topNovelDaily   = [];
  res.locals.topNovelWeekly  = [];
  res.locals.topNovelMonthly = [];
  res.locals.topNovelRated   = [];
  res.locals.topNovelBookmarks = [];
  res.locals.topNovelAlltime = [];
  // Dữ liệu khác
  res.locals.banners         = [];
  res.locals.rankUpEventsToday = [];
  res.locals.topReaders      = [];
  res.locals.topAuthors      = [];
  res.locals.recentComments  = [];
  res.locals.lastRead        = null;
  res.locals.activeGenre     = null;
  res.locals.searchQuery     = null;
  res.locals.isAuthorPage    = false;
  res.locals.authorName      = '';
  res.locals.filters         = { genre: '', status: '', minChapters: '', year: '', sort: 'newest', view_sort: '' };
  res.locals.currentPage     = 1;
  res.locals.totalPages      = 1;
  res.locals.stories         = [];
  res.locals.storyType       = 'novel';
  next();
});

// ĐĂNG KÝ CÁC TUYẾN ĐƯỜNG DẪN (ROUTES)
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const indexRoutes = require('./routes/index');
const cronRoutes = require('./routes/cron');

app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);
app.use('/api/cron', cronRoutes);
app.get(/^\/arena(\/.*)?$/, (req, res) => res.redirect('/')); // Chế độ Nữ Thần Chiến đã gỡ
app.use('/', indexRoutes); // Router này đặt cuối cùng để tránh xung đột định tuyến

// Xử lý lỗi 404 (Không tìm thấy trang)
app.use((req, res, next) => {
  res.status(404).send('Không tìm thấy trang yêu cầu (404 Not Found).');
});

// Khởi chạy Server khi chạy trực tiếp qua node
if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(`Ứng dụng đọc truyện đang chạy tại: http://localhost:${PORT}`);
    console.log(`Cổng cấu hình: ${PORT}`);
    console.log(`Hãy đảm bảo bạn đã chạy file schema.sql trên Supabase.`);
    console.log(`==================================================`);
  });
}


app.locals.getBadgeIcon = (val) => {
    if (!val) return '💎';
    const v = val.toLowerCase();
    if (v.includes('rồng') || v.includes('long')) return '🐉';
    if (v.includes('kiếm')) return '⚔️';
    if (v.includes('ma')) return '👿';
    if (v.includes('tiên')) return '🧚';
    if (v.includes('thần') || v.includes('đế') || v.includes('chúa') || v.includes('vương') || v.includes('tôn')) return '👑';
    if (v.includes('sáng thế') || v.includes('vô cực')) return '🌌';
    if (v.includes('hỗn độn')) return '🌪️';
    if (v.includes('quản trị') || v.includes('admin')) return '⚙️';
    if (v.includes('hổ')) return '🐯';
    if (v.includes('tước') || v.includes('chim')) return '🦚';
    if (v.includes('rùa') || v.includes('vũ')) return '🐢';
    if (v.includes('đọc giả') || v.includes('tân binh')) return '📚';
    return '💎';
};

module.exports = app;
