// Bản sửa sạn ch151–200 (story 7). [chương, chuỗi cũ, chuỗi mới, ghi chú]
// Đọc từ backup_soi151_200/db{n+1}.html.
const U = 'https://hdfwyfdrgkueatxkxuky.supabase.co/storage/v1/object/public/uploads/';
const IMG = (file, alt, cap) => `<p><img src="${U}${file}" alt="${alt}"></p><p style="text-align:center"><em>${cap}</em></p>`;
const BAN = IMG('char7-full-65-266620805.jpg', 'Đại Vương Nạm Bân', 'Đại Vương Nạm Bân — Hạng 22, mặt nạ quỷ vương, pháo đỏ.');
const SOL = IMG('char7-full-67-266622853.jpg', 'Thần Thụ Sol Ybent', 'Thần Thụ Sol Ybent — Hạng 26.');
const NAM = IMG('char7-full-64-266619970.jpg', 'Chiến Găng Văn Nam', 'Chiến Găng Văn Nam — Hạng 18, dùng găng.');
const KY = IMG('char7-full-63-266618846.jpg', 'Võ Thần Thắng Kỳ', 'Võ Thần Thắng Kỳ — Hạng 17, võ sư.');
const MAQUAN = IMG('char7-full-61-266617065.jpg', 'Huyết Thần Ma Quân', 'Huyết Thần Ma Quân — Tam đại ma thần, hạng 15.');
const THANH = IMG('char7-full-62-266618016.jpg', 'Mộc Thần Đình Thanh', 'Mộc Thần Đình Thanh — Hạng 16, hệ Mộc.');
const UNG = IMG('char7-full-93-266653992.jpg', 'Phong Ưng', 'Phong Ưng — Hạng 33.');
const NHU_OLD = IMG('char7-up3x-1-416704379.jpg', 'Nhunhi &amp; Ninhu', 'Nhunhi &amp; Ninhu');
const NHU_NEW = IMG('char7-up3x-1-416704379.jpg', 'Nhunhi &amp; Nhinhu', 'Nhunhi &amp; Nhinhu');
const ONG = IMG('char7-up3x-48-416744118.jpg', 'Vinh Ong', 'Vinh Ong');
const P = s => `<p>${s}</p>`;
const out = (ch, img, note) => [ch, img, '', `ẢNH LẠC: gỡ khỏi ch${ch} (${note})`];
const after = (ch, anchor, img) => [ch, anchor, anchor + img, `ẢNH LẠC: đặt lại ở ch${ch}, ngay lúc nhân vật xuất hiện`];
const before = (ch, anchor, img) => [ch, anchor, img + anchor, `ẢNH LẠC: đặt lại ở ch${ch}, ngay lúc nhân vật xuất hiện`];

module.exports = [
  // ===== ẢNH LẠC CHỖ =====
  out(168, BAN, 'Nạm Bân đã lộ mặt ở cuối ch167'),
  after(167, P('— Đó… đó chẳng phải Đại Vương Nạm Bân sao?'), BAN),
  out(180, SOL, 'chen giữa trận Kiệt – Thiên Phúc'),
  after(176, P('— Hạng 26 Thần Thụ Sol Ybent, hạ bởi nhóm của Đội Trưởng Quang!'), SOL),
  out(190, NAM, 'chen vào trận Âu Chiến – Thu Minh'),
  before(177, '<p>Thấy hai nàng vừa bị bom dồn ép, Chiến Găng Văn Nam xông ra', NAM),
  out(194, MAQUAN, 'chen vào trận Vô Ảnh – Phương Mai'),
  after(181, P('— Huyết Thần Ma Quân gục ngã trước Dịch Bệnh Quân Văn! Bị loại!'), MAQUAN),
  out(192, KY, 'chen vào ảo cảnh của Kiệt'),
  out(195, THANH, 'chen vào trận Hắc Đạt – Long Văn Lực'),
  after(181, P('— Võ Thần Thắng Kỳ và Mộc Thần Đình Thanh chạm trán nhau lưỡng bại câu thương, rồi bị Hắc Đạt Công Tử hạ gục cả hai!'), KY + THANH),
  out(196, UNG, 'chen vào trận Minh Nhật – Anh Tuấn'),
  before(182, '<p>Vinh Ong và Phong Ưng, đồng bọn của hắn,', UNG),
  out(199, ONG, 'chen vào đoạn đánh xe đi Thảo Thi'),
  before(184, P('— Cái… cái quái gì vậy!!! Vinh Ong của chúng ta!!!'), ONG),
  out(197, NHU_OLD, 'hai bộ giáp được giới thiệu ở ch175'),
  [175, 'nên nhìn đâu cũng thấy tối tăm mù mịt.</p>', 'nên nhìn đâu cũng thấy tối tăm mù mịt.</p>' + NHU_NEW, 'ẢNH LẠC: đặt ảnh Nhunhi & Nhinhu ngay đoạn giới thiệu; sửa chính tả "Ninhu" -> "Nhinhu"'],

  // ===== Bát Bảo =====
  [159, 'mà hắn từng nhìn thấy trên hai mảnh Bát Bảo hắn đã có.', 'mà hắn từng nhìn thấy trên những mảnh Bát Bảo hắn đã có.', 'Đến ch120 đã có 4 mảnh'],
  [159, P('Mảnh thứ ba. Con số trên nhẫn lập tức nhảy thành một trên ba.'), P('Mảnh thứ năm. Con số trên nhẫn lập tức nhảy thành một trên ba.'), 'Đếm mảnh Bát Bảo: 4 + 1 = 5'],
  [159, P('Mảnh Bát Bảo thứ tư.'), P('Mảnh Bát Bảo thứ sáu.'), 'Đếm mảnh Bát Bảo: 6'],
  [161, P('Bát Bảo: 4 mảnh – Đế'), P('Bát Bảo: 6 mảnh – Đế'), 'Đếm mảnh Bát Bảo (ch206 sau này cũng phải sửa theo: 7 mảnh, còn 1)'],

  // ===== Logic / mạch truyện =====
  [155, 'Thân phận Hoàng Liên Kiệt sẽ bị tiết lộ tới tai Hoàng Liên Sơn.', 'Hành tung của Hoàng Liên Kiệt sẽ bị tiết lộ tới tai Hoàng Liên Sơn.', 'Hoàng Liên Sơn đã biết cháu còn sống (ch95–96, lệnh truy sát ch141); thứ bị lộ là nơi hắn đang ở'],
  [155, 'Nếu Hoàng Liên Sơn biết hắn còn sống, họ sẽ không dừng ở đó.', 'Nếu Hoàng Liên Sơn biết hắn đang ở đâu, họ sẽ không dừng ở đó.', 'Như trên'],
  [158, 'Hắn chưa từng thấy họ, không biết họ là ai, chỉ nghe', 'Hắn nhớ hai gương mặt này trong đám thí sinh, nhưng chưa từng nói với họ câu nào, chỉ nghe', 'Xuân Bắc về nhì vòng 1, Lục Tô cùng thi, không thể "chưa từng thấy"'],
  [159, 'Kiệt đang mệt, đang vội, và không nhớ nổi mặt hai kẻ này là ai.', 'Kiệt đang mệt, đang vội, chẳng buồn nghe hết.', 'Hai người vừa tự giới thiệu ngay trước đó'],
  [159, '"Được rồi. Bình tĩnh. Để ta đi nhánh phía tây, hai người đi nhánh bờ suối."', '"Được rồi. Bình tĩnh. Để ta đi nhánh phía tây, ngươi đi nhánh bờ suối, Ngọc ở lại cổng chờ tin."', 'ch160 Lan Ngọc đứng chờ ở cổng bắc'],
  [160, 'nhìn thấy cả bốn người thì thở phào,', 'nhìn thấy cả ba người thì thở phào,', 'Chỉ có Hải, Vy Vy, Thiều quay về'],
  [162, P('Hàng trăm bóng người lao vào. Kiệt không vội, bước vào cuối cùng.'), P('Bảy mươi tư bóng người lao vào. Kiệt không vội, bước vào cuối cùng.'), 'MC vừa nói có 74 thí sinh'],
  [174, P('— Chậc, vậy mà đã xuống hạng 17 rồi sao. Phải tích cực săn mồi thêm.'), P('— Chậc, cướp được bằng ấy mà mới lên hạng 17 thôi sao. Phải tích cực săn mồi thêm.'), 'ch171 Lực đang hạng 18, vừa cướp điểm thì phải là lên hạng'],
  [177, 'mà là bốn đánh hai, và cả bốn đều nằm trên Chiến Tinh Bảng.', 'mà là ba đánh hai, và cả ba đều nằm trên Chiến Tinh Bảng.', 'Chỉ có Nạm Bân, Văn Nam, Viên Quang'],
  [180, '<p>Kiệt đáp lại. An Nhiên rưng rưng', '<p>Kiệt gật đầu. An Nhiên rưng rưng', '"Kiệt đáp lại." mà không có lời đáp'],
  [181, 'Vũ Anh cười nhạt, xoay quả cầu sang trái một chút.', 'Vũ Anh cười nhạt, xoay cái đầu lâu sang trái một chút.', 'Pháp bảo của Vũ Anh là cái đầu lâu'],
  [183, 'Ngoại trừ Vô Ảnh là con trai, bốn người còn lại đều là tuyệt sắc giai nhân,', 'Ngoại trừ Vô Ảnh và Minh Nhật là nam nhân, ba người còn lại đều là tuyệt sắc giai nhân,', 'Minh Nhật là nam (ch197 gọi "hắn", ảnh: chiến binh giáp nặng)'],
  [189, 'không xem trọng Thiếu Niên Anh Hùng Chiến', 'không xem trọng Tân Tinh Chiến', 'Tên giải cũ là Tân Tinh Chiến'],
  [189, 'đã dùng ở Thiếu Niên Anh Hùng Chiến.', 'đã dùng ở Tân Tinh Chiến.', 'Như trên'],

  // ===== Thống nhất tên =====
  [161, 'Linh kỹ: Siêu Sayda – Đế;', 'Linh kỹ: Siêu Xayda – Đế;', 'Các chương khác viết "Siêu Xayda"'],
  [161, 'Hấp Linh Pháp (tầng 1) – Huyền;', 'Hấp Tinh Pháp (tầng 1) – Huyền;', 'Tên gốc ở ch94–123: Hấp Tinh Pháp'],
  [165, 'Hấp Linh Pháp kéo phần linh lực', 'Hấp Tinh Pháp kéo phần linh lực', 'Hấp Tinh Pháp'],
  [187, 'Đốt Pháp Lực, Hấp Linh Pháp,…', 'Đốt Pháp Lực, Hấp Tinh Pháp,…', 'Hấp Tinh Pháp'],
  [193, '“Hấp Linh Pháp” Hai vũ kỹ', '“Hấp Tinh Pháp” Hai vũ kỹ', 'Hấp Tinh Pháp'],
  [193, 'Hấp Linh Pháp lại hút', 'Hấp Tinh Pháp lại hút', 'Hấp Tinh Pháp'],
  [162, 'hắn vác Hoàng Kim Kích Vương.', 'hắn vác Kích Kim Vương.', 'Tên kích ở ch61–121: Kích Kim Vương'],
  [163, 'Kiệt lôi Hoàng Kim Kích Vương từ', 'Kiệt lôi Kích Kim Vương từ', 'Kích Kim Vương'],
  [163, '<p>Hoàng Kim Kích Vương đâm xuyên', '<p>Kích Kim Vương đâm xuyên', 'Kích Kim Vương'],
  [167, 'Kiệt lôi Hoàng Kim Kích Vương ra', 'Kiệt lôi Kích Kim Vương ra', 'Kích Kim Vương'],
  [165, 'Tam Hợp Chưởng nặng hơn, nhưng dấu vết Lâm Chung nằm ở chỗ đó.', 'Ngũ Hợp Chưởng nặng hơn, nhưng nó mọc ra từ Tam Hợp Chưởng, mà dấu vết Lâm Chung nằm ở chỗ đó.', 'Tam Hợp Chưởng đã lên Ngũ Hợp Chưởng ở ch161'],
  [180, 'tung Song Ngũ Sắc Quyền về', 'tung Song Ngũ Hợp Quyền về', 'Chiêu tên là Ngũ Hợp Quyền (ch168, 172)'],
  [180, 'dồn nén Ngũ Sắc Quyền càng', 'dồn nén Ngũ Hợp Quyền càng', 'Ngũ Hợp Quyền'],
  [180, 'Ngũ Sắc Quyền, kỹ năng', 'Ngũ Hợp Quyền, kỹ năng', 'Ngũ Hợp Quyền'],
  [180, P('— Vong Hồn Trận! Truy Hồn! Tán Hồn Chàm!'), P('— Vong Hồn Trận! Truy Hồn! Tản Hồn Chảm!'), 'Tên hồn kỹ: Tản Hồn Chảm (ch161, 162)'],
  [184, 'Liên tiếp Tán Hồn Trảm, Truy Hồn', 'Liên tiếp Tản Hồn Chảm, Truy Hồn', 'Tản Hồn Chảm'],
  [182, P('Hạng 11: Thiên Phúc Thiên Ma.'), P('Hạng 11: Thiên Ma Thiên Phúc.'), 'Danh hiệu đứng trước tên (ch165)'],
];
