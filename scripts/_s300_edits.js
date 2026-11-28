// Sửa sạn ch251–300 (story 7). Mỗi mục: [chương truyện, chữ cũ, chữ mới, ghi chú, số chỗ (mặc định 1)]
const fs = require('fs');
const path = require('path');
const U = 'https://hdfwyfdrgkueatxkxuky.supabase.co/storage/v1/object/public/uploads/';
const IMG = (file, alt, cap) => `<p><img src="${U}${file}" alt="${alt}"></p><p style="text-align:center"><em>${cap}</em></p>`;
const out = (ch, img, note) => [ch, img, '', `ẢNH LẠC: gỡ khỏi ch${ch} (${note})`];
const after = (ch, anchor, img, note) => [ch, anchor, anchor + img, `ẢNH LẠC: đặt lại ở ch${ch}, ${note}`];
const raw = (ch) => fs.readFileSync(path.join(__dirname, '..', 'backup_soi251_300', `db${ch + 1}.html`), 'utf8');
// đoạn từ `needle` tới hết </p> gần nhất
const toParaEnd = (ch, needle) => { const h = raw(ch); const i = h.indexOf(needle); return h.slice(i, h.indexOf('</p>', i) + 4); };

const LANG_BEN = IMG('char7-up3x-7-416709982.jpg', 'Lăng Ben', 'Lăng Ben');
const LANG_DUE = IMG('char7-up3x-6-416709253.jpg', 'Lăng Duệ', 'Lăng Duệ');
const HAI_CA_MAP = IMG('char7-full-92-266652898.jpg', 'Hải Cá Mập', 'Hải Cá Mập — Hạng 35.');
const SINH_DOI = IMG('char7-up3x-61-416755730.jpg', 'Minh Khai &amp; Khai Quang', 'Minh Khai &amp; Khai Quang');
const THIEN_UYEN = IMG('char7-new-51-397075128.jpg', 'Thiên Uyên &amp; Minh Châu', 'Thiên Uyên (Nhị tỷ) và Minh Châu.');
const ANH_MINH = IMG('char7-up3x-26-416725597.jpg', 'Anh Minh', 'Anh Minh');

// ch279: đoạn hậu cần bị lắp lệch (Nhật ra trước, Ánh Ngọc về bàn lẩu) đứng trước đoạn gốc "Cùng lúc đó"
const h279 = raw(279);
const a279 = h279.indexOf('<p>“Ra trước đi.');
const bKey = '“Nhà vệ sinh dạo này sạch ghê.”';
const b279 = h279.indexOf(bKey, a279) + bKey.length;
const DEL279 = h279.slice(a279, b279);

const BRIDGE253 =
  '<p>Tiếng hô hoán vừa dứt, Đinh Quyền đã đích thân có mặt ở tầng một. Hắn chẳng buồn đuổi theo ba tên nhãi, chỉ cười khà khà rồi thả ra một làn khói đen. Dịch bệnh lan khắp tầng tháp, ai hít phải đều ho ra máu, tay chân rã rời. Muốn giải dịch, chỉ có lọ kháng nguyên duy nhất trong tay phe Vũ Hán.</p>'
  + '<p>Không thể ẩn nấp thêm, Tam Hải ra hiệu cho quân đội xông vào. Pháp Y, Đa Ưng, Đa Ma cùng đám Samurai, Ninja, Yakuza ùa lên tầng một, hai phe lập tức hỗn chiến. “Hải, ở lại đây giúp Tam Hải lão. Thiều, theo tao lên trên!” Kiệt nói rồi cùng Thiều phá vòng vây lao lên cầu thang. Hải gật đầu, xoay người chắn lối truy binh.</p>'
  + '<p>Giữa lúc hỗn loạn, Hắc Đạt bước ra, trên tay cầm chính lọ kháng nguyên duy nhất. Hắn tuyên bố đã chán làm chó cho Đinh Quyền, muốn quay sang phe Tam Hải. Đăng Dũng cũng nhân cơ hội xin gia nhập, nhưng Tam Hải chỉ im lặng, chưa chịu tin ai.</p>';

module.exports = [
  // --- Lỗi chữ / viết hoa ---
  [251, '“mấy tên được', '“Mấy tên được', 'viết hoa đầu câu thoại'],
  [252, '“thằng béo ấy rồi', '“Thằng béo ấy rồi', 'viết hoa đầu câu thoại'],
  [252, '“hắn chạy như con chó', '“Hắn chạy như con chó', 'viết hoa đầu câu thoại'],
  [283, '<p>Bảo Nhật, Bảo Nhật… lại ngủ gật rồi.', '<p>“Bảo Nhật, Bảo Nhật… lại ngủ gật rồi.', 'thiếu ngoặc mở thoại'],
  [289, 'Nhật kêu cót két', 'Giường kêu cót két', 'gõ nhầm (theo duyệt)'],
  [298, 'Nhật kêu cót két', 'Giường kêu cót két', 'gõ nhầm (theo duyệt)'],
  [292, 'chậm dãi lùi lại', 'chậm rãi lùi lại', 'chính tả'],
  [296, 'chạy tới ôm trầm.', 'chạy tới ôm chầm.', 'chính tả'],

  // --- Hổng mạch ch252 → ch253 (HỎI) ---
  [253, '<p>Khoảnh khắc Hắc Đạt ném lọ kháng nguyên đi,', BRIDGE253 + '<p>Khoảnh khắc Hắc Đạt ném lọ kháng nguyên đi,', 'HỎI: thêm đoạn nối giữa ch252 và ch253 (dịch bệnh, quân tới, Kiệt–Thiều lên trên, Hắc Đạt cầm lọ kháng nguyên giả quay phe)'],

  // --- Logic / tên ---
  [254, 'quét sạch đám kiến này cho ta, các Gift!', 'quét sạch đám kiến này cho ta, lũ khổng lồ!', '"các Gift" là từ lạ, đám này là lũ khổng lồ'],
  [255, 'Phương Tuấn cười dài, hai cái đầu cùng lúc gầm thét.', 'Phương Tuấn cười dài. Hai con voi cùng lúc gầm thét.', 'Phương Tuấn không có hai đầu; hai con voi gầm'],
  [257, '<em>Nanh Bạc — Sói tộc, quân tử.</em>', '<em>Nanh Bạc — huyết mạch Hổ Nanh Kiếm, quân tử.</em>', 'chú thích ảnh: Nanh Bạc mang huyết mạch Hổ Nanh Kiếm'],
  [252, 'Sa Sa Ki', 'Sasaki', 'thống nhất tên Sasaki'],
  [258, 'Hắc Mưu', 'Hắc Miêu', 'thống nhất tên Hắc Miêu'],
  [261, 'Hắc Mưu', 'Hắc Miêu', 'thống nhất tên Hắc Miêu', 5],
  [259, 'Tượng Binh, Tượng Địa và Tượng Vương', 'Tượng Binh, Tượng Địa và Tượng Lí', 'chỉ huy Tượng tộc là Tượng Lí (ch244)'],
  [262, 'mà không gặp cái bẫy nào,', 'mà không gặp thêm cái bẫy nào,', 'vừa dính bẫy khói độc ở đoạn trước'],
  [263, '“Thất Hợp Quyền!”', '“Thất Hợp Chưởng!”', 'tên chiêu Thất Hợp Chưởng (ch232)', 2],
  [267, '<p>Trên tầng năm, Long Văn Lực', '<p>Trên tầng sáu, Long Văn Lực', 'Ngọ Đình Khương trấn tầng sáu'],
  [267, 'Hải nhảy thẳng từ tầng năm xuống', 'Hải nhảy thẳng từ tầng sáu xuống', 'Ngọ Đình Khương trấn tầng sáu'],
  [268, 'vừa lúc leo lên được tầng năm.', 'vừa lúc leo lên được tầng sáu.', 'Ngọ Đình Khương trấn tầng sáu'],
  [267, 'hắn là Thượng Thánh đấy.', 'hắn là Trung Thánh đấy.', 'Linh Thánh cấp 6 = Trung Thánh'],
  [267, ' “Hải Lưu Xoáy!” Hải đạp không, tạo hai dòng nước bay lên, ánh mắt găm vào Long Văn Lực. “Đừng nói gì hết. Ta quay lại đây để tự tay hạ Ngọ Đình Khương.” “Hiểu rồi!” Lực tơi tả mà cười, siết chặt Ngạo Thương đã được nâng cấp.', '', 'bỏ đoạn cuối lặp nguyên văn đầu ch268'],
  [273, 'chia hai nhóm chín người.', 'chia hai nhóm.', 'nhóm một chỉ có 7 người (18 = 7 + 11)'],
  [273, 'Giữ lại chín người!', 'Giữ lại bảy người!', 'nhóm một chỉ có 7 người'],
  [276, 'Hạng 13 Long Tử Long Lực.', 'Hạng 13 Long Văn Lực.', 'tên trên bảng xếp hạng'],
  [276, 'thì ba tên Viên Quang, Lục Tô, Đình Hướng với Xuân Bắc', 'thì bốn tên Viên Quang, Lục Tô, Đình Hướng và Xuân Bắc', 'đếm đủ bốn người'],
  [278, 'một cô gái tóc xanh lá cắt ngắn ngang vai tên Dung,', 'cô bạn cùng phòng tóc nâu cắt ngắn ngang vai tên Phù Dung,', 'bạn cùng phòng Hải Yến là Phù Dung tóc nâu (ch274)'],
  [279, DEL279, '<p>', 'HỎI: bỏ đoạn hậu cần lắp lệch (Nhật ra trước, Ánh Ngọc về bàn lẩu) để "Cùng lúc đó, ở bữa tiệc" thành đoạn riêng; không đụng cảnh nóng'],
  [282, 'Tu vi hắn vượt Linh Đồ tầng mười,', 'Tu vi hắn đã lên đỉnh Linh Đồ,', 'cấp tối đa là 9'],
  [285, 'Tên mắt hí', 'Tên mắt lé', 'đã giới thiệu là "tên mắt lé"'],
  [285, 'Dao của lão hí', 'Dao của lão lé', 'đã giới thiệu là "tên mắt lé"'],
  [288, 'Lăng Lê', 'Lăng Lệ', 'tên Lăng Lệ (ảnh + chú thích)', 2],
  [288, 'Siêu xayda', 'Siêu Xayda', 'viết hoa tên chiêu'],
  [291, 'Hơn nữa còn giết Lăng Ben và đánh hạ Lăng Hàn.” “À, hai người họ Lăng đó sao? Ta không rõ tại sao mình lại đánh họ,', 'Hơn nữa còn đánh trọng thương Lăng Lệ.” “À, tên họ Lăng đó sao? Ta không rõ tại sao mình lại đánh hắn,', 'Lăng Ben còn sống gác cửa ở ch294, Lăng Hàn không có; Bảo Nhật chỉ đánh Lăng Lệ (ch288)'],
  [294, 'Hiển nhiên anh ta đã hạ xong Lăng Ben.', 'Hiển nhiên anh ta đã cắt đuôi được Minh Thuận.', 'Lăng Ben do Kiệt tự đánh nát; Kị Sĩ đang chặn Minh Thuận'],
  [295, '<p>“Tam Hợp Quyền!”', '<p>“Ngũ Hợp Quyền!”', 'đã lên Ngũ Hợp từ ch161'],
  [295, 'Kỵ Sĩ Pháp Sư', 'Kị Sĩ Pháp Sư', 'thống nhất cách viết Kị Sĩ', 2],
  [295, 'Siêu xayda', 'Siêu Xayda', 'viết hoa tên chiêu'],
  [296, 'cho Kiệt ăn bồi bổ', 'cho Bảo Nhật ăn bồi bổ', 'lúc này Bảo Nhật đang điều khiển cơ thể'],
  [296, '<p>Mấy ngày sau, Kiệt rốt cuộc', '<p>Ba ngày sau, Kiệt rốt cuộc', 'khớp tiêu đề và câu "Mất ba ngày"'],
  [296, 'tập luyện khi con ngủ không?', 'tập luyện khi em ngủ không?', 'Bảo Nhật xưng "em" với sư phụ'],
  [298, 'đứng ngay trước cửa nhà trọ,', 'đứng ngay trước cửa phòng ký túc xá,', 'Kiệt ở ký túc xá Ẩn Môn'],
  [298, '<p>Lễ tốt nghiệp Ẩn Môn.</p>', '<p>Kỳ thi tốt nghiệp Ẩn Môn.</p>', 'chương sau là kỳ thi, chưa phải lễ'],

  // --- Chương 300 (wiki) ---
  [300, 'Linh Giả, Linh Sĩ, Linh Hoàng, Linh Vương, Linh Thần, Linh Đế.', 'Linh Đồ, Linh Giả, Linh Sĩ, Linh Hoàng, Linh Vương, Linh Thần, Linh Thánh, Linh Đế.', 'wiki: đủ tám đại cảnh giới'],
  [300, 'Kiệt đang ở hệ thống cấp 3, cần 15 triệu tiền điện thoại để nâng lên cấp 4.', 'Kiệt đã dồn đủ 15 triệu tiền điện thoại và đang nâng hệ thống từ cấp 3 lên cấp 4 (mất một tháng).', 'wiki: khớp ch298'],
  [300, 'Độc Khí, Truy Hồn,', 'Độc Khí, Truy Vong Hồn,', 'wiki: tên hồn kỹ ch298'],
  [300, 'Minh Đạt cùng nhóm Đạt Ma.', 'Minh Đạt cùng Minh Đạt Bang.', 'wiki: tên bang'],
  [300, 'mở Huyết Xích tầng hai.', 'mở Huyết Ấn tầng hai.', 'wiki: Huyết Ấn'],
  [300, 'Ch299: Linh Thần 3 sao,', 'Ch299: Linh Thần 5 sao,', 'wiki: đã hấp thụ Lôi Thần Hài lên 5 sao'],
  [300, 'tiền điện thoại hơn 8 triệu,', 'đã dồn đủ 15 triệu để nâng hệ thống lên cấp 4,', 'wiki: khớp ch298'],

  // --- Ảnh lạc chỗ ---
  out(280, HAI_CA_MAP, 'cảnh khác'),
  after(276, 'Hạng 35 Vua Biển Hải Cá Mập.</p>', HAI_CA_MAP, 'ngay dòng Hạng 35 trên bảng'),
  out(286, SINH_DOI, 'cảnh diễn kịch'),
  after(285, toParaEnd(285, '<p>“Hai thằng sinh đôi Minh Khai và Khai Quang đâu?”'), SINH_DOI, 'lúc cặp sinh đôi bước vào'),
  [291, LANG_BEN, LANG_DUE, 'ẢNH LẠC: ch291 là cảnh Lăng Duệ lên tiếng, đổi ảnh Lăng Ben thành ảnh Lăng Duệ'],
  out(294, LANG_DUE, 'cảnh Minh Dự, Lăng Duệ không có mặt'),
  after(294, toParaEnd(294, '<p>Kiệt bước tới cửa phòng cấm'), LANG_BEN, 'lúc Lăng Ben gác cửa phòng cấm'),
  out(298, THIEN_UYEN, 'giữa cảnh Kiệt và Bảo Nhật trong tiềm thức'),
  after(297, 'lần này của Chu Hồng.</p>', THIEN_UYEN, 'lúc Thiên Uyên lần đầu xuất hiện'),
  out(300, ANH_MINH, 'chương wiki'),
  after(299, 'đang không vui nhìn Anh Minh.</p>', ANH_MINH, 'lúc Anh Minh xuất hiện'),
];
