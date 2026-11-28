// Bản sửa sạn ch201–250 (story 7). [chương, chuỗi cũ, chuỗi mới, ghi chú, số chỗ (mặc định 1)]
// Đọc từ backup_soi201_250/db{n+1}.html.
const U = 'https://hdfwyfdrgkueatxkxuky.supabase.co/storage/v1/object/public/uploads/';
const IMG = (file, alt, cap) => `<p><img src="${U}${file}" alt="${alt}"></p><p style="text-align:center"><em>${cap}</em></p>`;
const THANHCHU = IMG('char7-up3x-57-416751948.jpg', 'Thành chủ Nguyệt Thành', 'Thành chủ Nguyệt Thành');
const NGO = IMG('char7-full-78-266636567.jpg', 'Ngọ Đình Khương', 'Ngọ Đình Khương — Chỉ huy khủng bố thứ nhất, kẻ phóng hỏa, Linh Thánh cấp sáu.');
const PHUONG = IMG('char7-full-79-266637942.jpg', 'Phương Tuấn', 'Phương Tuấn — Chỉ huy khủng bố thứ ba, hóa voi ma mút, Linh Thánh cấp hai.');
const HACMIEU = IMG('char7-up3x-38-416735673.jpg', 'Hắc Miêu Miêu', 'Hắc Miêu Miêu');
const TUONGBINH = IMG('char7-up3x-37-416734719.jpg', 'Tượng Binh', 'Tượng Binh');
const out = (ch, img, note) => [ch, img, '', `ẢNH LẠC: gỡ khỏi ch${ch} (${note})`];
const after = (ch, anchor, img, note) => [ch, anchor, anchor + img, `ẢNH LẠC: đặt lại ở ch${ch}, ${note}`];
const HTP = 'Tên chiêu: Hấp Linh Pháp → Hấp Tinh Pháp';

module.exports = [
  // ch201–206
  [201, 'Hấp Linh Pháp', 'Hấp Tinh Pháp', HTP, 3],
  [202, 'Mà chủ nhân bắn mười phát nó mới chết', 'Mà chủ nhân bắn ba phát nó mới chết', 'Đoạn trên ghi bắn ba phát, câu sau lại thành mười phát'],
  [202, 'có mười hai người tu sĩ đang đứng', 'có mười một người tu sĩ đang đứng', 'Đếm lại: 6 người giới thiệu + 5 người ở góc = 11, cộng Kiệt mới thành 12'],
  [203, 'Hấp Linh Pháp', 'Hấp Tinh Pháp', HTP],
  [204, '“Ba ngày trước bị tà khí ăn mòn', '“Mấy hôm trước bị tà khí ăn mòn', 'Trận với Thiên Phúc đã cách hơn ba ngày'],
  [206, 'Siêu Sayda, cấp Đế', 'Siêu Xayda, cấp Đế', 'Bảng trạng thái: Siêu Sayda → Siêu Xayda'],
  [206, 'Hấp Linh Pháp tầng một', 'Hấp Tinh Pháp tầng một', 'Bảng trạng thái: ' + HTP],
  [206, 'Tán Hồn Chảm cấp Hoàng', 'Tản Hồn Chảm cấp Hoàng', 'Bảng trạng thái: Tán Hồn Chảm → Tản Hồn Chảm'],
  [206, 'Bát Bảo năm mảnh cấp Đế', 'Bát Bảo bảy mảnh cấp Đế', 'Bát Bảo: 6 mảnh sau ch159, nhặt thêm 1 → 7'],
  [206, 'năm mảnh rồi, còn hai mảnh nữa là mở được Bát Bảo', 'bảy mảnh rồi, còn một mảnh nữa là mở được Bát Bảo', 'Bát Bảo: 6 mảnh sau ch159, nhặt thêm 1 → 7, còn 1'],
  [206, 'Ngoài lều, mặt trời lên từ phía đông, nhuộm vàng vách đá lạnh.', 'Ngoài cửa sổ nhà trọ, mặt trời lên từ phía đông, nhuộm vàng vách núi xa.', 'Hai người đang ở nhà trọ ven đường (p11), không phải trong lều'],
  // ch207–215 Nguyệt Thành
  out(207, THANHCHU, 'ảnh Thành chủ đặt lúc mới tới địa phận, ông ta chưa xuất hiện'),
  [208, 'Chủ nhân, trong làng không có lấy một người trẻ nào ở độ tuổi tòng quân. Còn lại toàn trai tráng hạng trung, người già và trẻ nhỏ.', 'Chủ nhân, trai tráng khỏe mạnh trong làng gần như không còn ai. Còn lại toàn thanh niên gầy yếu, người già và trẻ nhỏ.', 'Câu tự mâu thuẫn: "không có người trẻ" rồi "toàn trai tráng"; chương sau thanh niên trong làng vẫn đánh cướp'],
  [208, '“Ông nói còn hai mươi ngày?”', '“Còn bao lâu nữa thì tới hạn hả ông?”', 'Ông lão chưa hề nói "hai mươi ngày"'],
  [208, '“Còn mười chín. Hôm nay', '“Còn mười chín ngày. Hôm nay', 'Đi kèm câu hỏi ở trên'],
  [209, 'Tới kỳ hạn rồi.', 'Sắp tới kỳ hạn rồi.', 'Còn 19 ngày mới tới hạn, đây là đợt "nhắc nợ"'],
  [209, 'hắn quay hắn như quay con rối rơm', 'hắn quay gã như quay con rối rơm', 'Lẫn đại từ (Kiệt quay tên cầm roi)'],
  [209, '“Tam Hợp Chưởng.” Cái chưởng', '“Ngũ Hợp Chưởng.” Cái chưởng', 'Tam Hợp Chưởng đã thành Ngũ Hợp Chưởng từ ch161'],
  [210, 'Tam Hợp Quyền.”', 'Ngũ Hợp Quyền.”', 'Đã lên Ngũ Hợp (ch211 cũng dùng Ngũ Hợp Quyền)'],
  [210, 'Hắn tưởng mình vượt một đại cảnh giới đánh người là xong', 'Hắn tưởng mình vượt cấp đánh người là xong', 'Kiệt đã Vương cấp, Hằng Đại Thượng Vương: cùng đại cảnh giới'],
  [211, 'Huyền Linh Pháp', 'Huyễn Di Pháp', 'Thân pháp trong bảng là Huyễn Di Pháp'],
  [211, 'nhiều cao thủ thần cấp như bọn Thiên Phúc', 'nhiều cao thủ hàng đầu như bọn Thiên Phúc', 'Thiên Phúc không phải Thần cấp'],
  [212, 'chiêu Ngàn Dây Trói Buộc', 'chiêu Ngàn Dây Trợ Lực', 'Tên chiêu trong bảng là Ngàn Dây Trợ Lực'],
  [212, 'Hấp Linh Pháp', 'Hấp Tinh Pháp', HTP],
  [212, 'thăng thành vũ khí Huyền cấp', 'thăng thành vũ khí Địa cấp', 'Ki Kiếm vốn đã cấp Huyền (bảng ch206), nuốt xương phải lên Địa'],
  [213, 'giúp Ki Kiếm lên Huyền cấp', 'giúp Ki Kiếm lên Địa cấp', 'Theo mục trên'],
  after(214, 'mà đánh ngã được cả đội thị vệ như thế.</p>', THANHCHU, 'lúc Thành chủ ra tiếp Kiệt'),
  [214, 'điện thoại nokia', 'điện thoại Nokia', 'Viết hoa tên hãng'],
  [214, '“Dạ, chủ nhân.” Sau khi sắp xếp xong, hắn quay về làng', '“Dạ, chủ nhân.” Hôm sau, mọi việc đã sắp xếp xong, hắn quay về làng', 'Kiệt nói "Ngày mai ta rời đi", thành chủ hẹn "ngày mai sắp xếp", nhưng truyện cho đi luôn trong ngày'],
  // ch216–223
  [217, 'ả không chịu mở mắt', 'nó không chịu mở mắt', 'Lâm Mưu là nam (mèo đen béo, "hắn")'],
  [219, 'Huyễn Thân Pháp', 'Huyễn Di Pháp', 'Tên thân pháp'],
  [221, 'Huyễn Thân Pháp', 'Huyễn Di Pháp', 'Tên thân pháp'],
  [221, 'muốn ép thần chủng ra ngoài', 'muốn ép Ma Chủng ra ngoài', 'Cùng đoạn gọi là Ma Chủng'],
  [222, '“Kiếm Phá Thần!”', '“Kiếm Phá Vạn Thần!”', 'Tên chiêu của Ki Kiếm (ch141, ch212)'],
  [222, '“Thôi Tâm Quyền!” Hắn dùng chút linh lực ít ỏi, một quyền đấm thẳng xuống đất', '“Thôi Tâm Chưởng!” Hắn dùng chút linh lực ít ỏi, một chưởng đánh thẳng xuống đất', 'Võ kỹ là Thôi Tâm Chưởng Pháp'],
  // ch226–228 Cung Gia
  [226, 'Ngàn Dây Trói Buộc kết!', 'Ngàn Dây Trợ Lực kết!', 'Tên chiêu'],
  [228, '<p>– Siêu Sayda, Đế</p>', '<p>– Siêu Xayda, Đế</p>', 'Bảng trạng thái: Siêu Xayda'],
  [228, '– Hấp Linh Pháp tầng một', '– Hấp Tinh Pháp tầng một', 'Bảng trạng thái: ' + HTP],
  [228, '<p>– Tán Hồn Chảm</p>', '<p>– Tản Hồn Chảm</p>', 'Bảng trạng thái: Tản Hồn Chảm'],
  [228, '– Bát Bảo, năm mảnh, cấp Đế', '– Bát Bảo, bảy mảnh, cấp Đế', 'Bát Bảo: 7 mảnh (theo ch206)'],
  [228, '<p>– Mảnh bản đồ da dê</p>', '<p>– Mảnh bản đồ da dê</p><p>– Mảnh Hỏa Ngọc Lân</p>', 'Hành trang thiếu mảnh Hỏa Ngọc Lân tộc trưởng tặng ở ch210'],
  [228, '– Ki Kiếm, cấp Huyền', '– Ki Kiếm, cấp Địa', 'Ki Kiếm đã lên Địa cấp ở ch212'],
  // ch233–237 lăng mộ
  [233, '“Vũ Hán?” Kiệt thu hẹp mắt. Thì ra đây là Vũ Hán. Cái đầu rồng kia chỉ là hư ảnh Pháp thân của hắn. Lần đầu Kiệt nhìn thấy kẻ thù mà mình phải đánh bại', '“Vũ Hán.” Kiệt thu hẹp mắt. Cái đầu rồng kia chỉ là hư ảnh Pháp thân của hắn. Lần trước ở thọ yến, Kiệt phải cúi đầu không dám để ông ta nhìn mặt. Lần này hắn đứng thẳng nhìn kẻ thù mà mình phải đánh bại', 'Kiệt đã thấy Vũ Hán ở thọ yến (ch112), không phải lần đầu'],
  [234, 'Hắn dáng cao, mặt hơi dài, cười chẳng giống', 'Vẫn là người đàn ông ngoài năm mươi, vai rộng, râu cắt gọn như hôm thọ yến, cười chẳng giống', 'ch112 tả Vũ Hán ngoài năm mươi, vai rộng, râu cắt gọn, không cao'],
  [235, '“các ngươi tất cả chết chắc.”', '“Các ngươi tất cả chết chắc.”', 'Viết hoa đầu câu thoại'],
  [235, '“là ta đỡ hết', '“Là ta đỡ hết', 'Viết hoa đầu câu thoại'],
  [235, 'Siêu Sayda', 'Siêu Xayda', 'Tên bí thuật'],
  [237, 'Mình Đồng Da Sắt, giáp, tất cả lớp này', 'Mình Đồng Da Sắt, khiên gió Thiên Phong, giáp, tất cả lớp này', 'Kiệt vừa sáng tạo công pháp phòng ngự Thiên Phong (ch232) mà lúc dốc hết phòng ngự lại không dùng'],
  // ch238–246 ảnh lạc + lỗi nhỏ
  after(238, '<em>Đinh Quyền — Chỉ huy khủng bố thứ hai, thiên tài chế tạo, hóa khủng long cổ dài.</em></p>', NGO + PHUONG, 'cạnh ảnh Đinh Quyền, lúc bộ ba khủng bố xuất hiện'),
  out(239, NGO, 'đang ở cảnh họp phe Lãnh Di'),
  out(240, PHUONG, 'đang ở cảnh Long tộc'),
  [242, 'cái tên Vương Thể Lâm Hải không ngừng', 'cái tên Vương Thể Lâm Năng Hải không ngừng', 'Thiếu chữ trong tên'],
  after(244, 'Chỉ huy trưởng Cẩu Tộc Bạch Cẩu, Thượng Vương.”</p>', TUONGBINH + HACMIEU, 'ngay danh sách chỉ huy Tượng tộc, Miêu tộc'),
  [244, '“ta có công gì đâu', '“Ta có công gì đâu', 'Viết hoa đầu câu thoại'],
  out(245, HACMIEU, 'đang ở cảnh Kiệt ăn cơm với Pháp Y'),
  [245, '“hai thằng bay lại đồng thanh kìa!”', '“Hai thằng bay lại đồng thanh kìa!”', 'Viết hoa đầu câu thoại'],
  [245, '“chuyện đó cứ để sau.', '“Chuyện đó cứ để sau.', 'Viết hoa đầu câu thoại'],
  out(246, TUONGBINH, 'đang ở cảnh Tam Hải dạy thiên phú'),
  [246, 'Trong chiếc cổ hũ bên hông', 'Trong chiếc hũ cổ bên hông', 'Đảo chữ'],
  [247, 'chưa từng biết gì về giả kim thuật', 'chưa từng biết gì về luyện khí', 'Tam Hải là luyện khí sư, không phải giả kim'],
  [249, '“Hừm, tử khí của người dày quá.”', '“Hừm, tử khí của ngươi dày quá.”', 'Lỗi chính tả người → ngươi'],
  [249, '“một cô gái nhỏ như ngươi', '“Một cô gái nhỏ như ngươi', 'Viết hoa đầu câu thoại'],
  [250, 'đâu nhé..”', 'đâu nhé.”', 'Thừa dấu chấm'],
];
