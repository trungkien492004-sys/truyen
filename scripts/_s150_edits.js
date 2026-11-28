// Bản sửa sạn ch101–150 (story 7). [chương, chuỗi cũ, chuỗi mới, ghi chú]
// Mọi chương đọc từ backup_soi101_150/db{n+1}.html (ch56/86/87/95/99 là bản DB hiện tại, đã tải lại).
const U = 'https://hdfwyfdrgkueatxkxuky.supabase.co/storage/v1/object/public/uploads/';
const IMG = (file, alt, cap) => `<p><img src="${U}${file}" alt="${alt}"></p><p style="text-align:center"><em>${cap}</em></p>`;
const LINH = IMG('char7-up3x-35-416732532.jpg', 'Nguyễn Văn Linh', 'Nguyễn Văn Linh');
const BIEN = IMG('char7-up3x-12-416714063.jpg', 'Long Biên', 'Long Biên');
const LAY = IMG('char7-up3x-63-416757552.jpg', 'Long Lừng Lẫy', 'Long Lừng Lẫy');
const CONDO = IMG('char7-up3x-34-416731821.jpg', 'Côn Đồ', 'Côn Đồ');
const OANH = IMG('char7-up3x-33-416731026.jpg', 'Kiều Oanh', 'Kiều Oanh');
const TAM = IMG('char7-up3x-32-416730403.jpg', 'Hinh Như Tâm', 'Hinh Như Tâm');
const HAI = IMG('char7-full-35-266590094.jpg', 'Hải – Mộc Thần Giáp (mode)', 'Lâm Năng Hải dạng Mộc Thần Giáp — da nổi vân gỗ, cứng như thần mộc.');
const CAT = IMG('char7-full-110-266673844.jpg', 'Huyết Cát', 'Huyết Cát — Thủ hạ Huyết Tộc, bị Linh Linh rút máu.');
const HOA = IMG('char7-up3x-51-416746685.jpg', 'Tiêu Minh Hoa', 'Tiêu Minh Hoa');
const VUA = IMG('char7-new-10-397050015.jpg', 'Ải Nhân Quốc Vương', 'Ải Nhân Quốc Vương');
const HUONG = IMG('char7-new-7-397046999.jpg', 'Ngọc Hoa Hương', 'Ngọc Hoa Hương');
const LIET = IMG('char7-up3x-11-416713370.jpg', 'Hoàng Liệt', 'Hoàng Liệt');

const P = s => `<p>${s}</p>`;
const mv = (from, to, img, anchor, note) => [
  [from, img, '', `ẢNH LẠC: gỡ khỏi ch${from} (${note})`],
  [to, anchor, anchor + img, `ẢNH LẠC: đặt lại ở ch${to}, ngay chỗ nhân vật xuất hiện`],
];

module.exports = [
  // ===== ẢNH LẠC CHỖ =====
  ...mv(104, 87, LINH, P('— Đội Âu Đại Lục, thành viên Nguyễn Văn Linh!'), 'thí sinh Tân Tinh'),
  ...mv(105, 86, BIEN, P('— Đội Đại Dương Đại Lục, thành viên Long Biên!'), 'thí sinh Tân Tinh'),
  ...mv(106, 87, LAY, P('— Đội Đại Dương Đại Lục, thành viên Long Lừng Lẫy!'), 'thí sinh Tân Tinh'),
  ...mv(108, 86, CONDO, P('— Đội Đại Dương Đại Lục, thành viên Côn Đồ!'), 'thí sinh Tân Tinh'),
  ...mv(109, 87, OANH, P('— Đội Mỹ Đại Lục, thành viên Kiều Oanh!'), 'thí sinh Tân Tinh'),
  ...mv(110, 86, TAM, P('— Thành viên Hinh Như Tâm của Mỹ Đại Lục!'), 'thí sinh Tân Tinh'),
  ...mv(111, 56, HAI, P('— Ha ha ha! Thành công rồi! Từ hôm nay, thân thể ta có thêm Mộc Thần Giáp, phòng ngự tăng gấp nhiều lần!'), 'Hải luyện Mộc Thần Giáp ở ch56'),
  ...mv(112, 95, CAT, P('— Ha ha, xong rồi sao? Ngươi cũng nhanh thật đấy, Huyết Cát!'), 'Huyết Cát ở arc huyết giới'),
  ...mv(113, 99, HOA, P('Đang định rời đi, lão già tên Phao Hà liền bị Tiêu Minh Hoa gọi lại.'), 'Tiêu Minh Hoa xuất hiện ở ch99'),
  [137, VUA, '', 'ẢNH LẠC: gỡ khỏi ch137 (vua chỉ mới được nhắc tên)'],
  [144, '<p>Ải Nhân Quốc Vương ngồi giữa', VUA + '<p>Ải Nhân Quốc Vương ngồi giữa', 'ẢNH LẠC: đặt lại ở ch144, lúc vua xuất hiện'],
  [139, HUONG, '', 'ẢNH LẠC: gỡ ảnh Ngọc Hoa Hương ở đầu ch139'],
  [137, '<p>Ngọc Hoa Hương. Chị họ của thân xác này,', HUONG + '<p>Ngọc Hoa Hương. Chị họ của thân xác này,', 'ẢNH LẠC: đặt ảnh Ngọc Hoa Hương ở ch137, lúc nàng xuất hiện'],
  [140, LIET, '', 'ẢNH LẠC: gỡ ảnh Hoàng Liệt ở ch140 (giữa chương)'],
  [138, P('"Hoàng Liệt."'), P('"Hoàng Liệt."') + LIET, 'ẢNH LẠC: đặt ảnh Hoàng Liệt ngay lúc hắn xưng tên ở ch138'],

  // ===== ch101–109 =====
  [102, 'và hai bàn tay trượt trên người nàng lúc nàng không còn biết gì.', 'và hai bàn tay trượt trên người nàng ngay trước khi nàng ngất đi.', 'ch101: bị sờ trước, rồi mới bị chặt gáy ngất'],
  [104, P('— Ngồi đi, Hoàng... — Nàng ngừng lại. — Ta vẫn chưa biết tên ngươi. Nhưng ta nghĩ ngươi biết ta muốn hỏi gì.'), P('— Ngồi đi, ngươi... — Nàng ngừng lại. — Ta vẫn chưa biết tên ngươi. Nhưng ta nghĩ ngươi biết ta muốn hỏi gì.'), 'Nàng chưa biết tên hắn mà đã gọi "Hoàng"'],
  [105, P('— Bốn ngày trước. Trên sa mạc.'), P('— Hai ngày trước. Trên sa mạc.'), 'Mốc thời gian: vụ cướp mới hôm kia'],
  [105, 'Ta đi ngang, đánh bọn sa phỉ. Mọi người đều tưởng ta anh hùng cứu mỹ nhân. Thật ra ta đi hôi của. Ta lấy túi trữ vật của bọn chúng. Trong đó có một mảnh Bát Bảo.', 'Ta đi ngang, đeo mặt nạ bước xuống. Mọi người đều tưởng ta anh hùng cứu mỹ nhân. Thật ra ta đi hôi của. Ta bắt cả hai bên nộp túi trữ vật. Lục hết không thấy thứ ta cần, ta mới đi gỡ mảnh Bát Bảo buộc ở thắt lưng nàng.', 'CẦN DUYỆT: lời thú tội phải khớp ch101 (bắt 2 phe nộp túi, gỡ Bát Bảo ở thắt lưng nàng)'],
  [105, P('— Lúc đó ta không biết nó của nhà nàng. Sau này mới nghe nói.'), P('— Lúc đó ta chỉ biết nó là mảnh Bát Bảo ta cần, không biết nó là đồ gia truyền nhà nàng. Sau này mới nghe nói.'), 'CẦN DUYỆT: nàng đã xưng là người Cung gia, nên chỉ có thể "không biết là đồ gia truyền"'],
  [105, '— Giọng khàn. Mặt nạ sắt. Cây kích đen.', '— Giọng khàn. Mặt nạ sắt. Cây kích vàng.', 'Kích Kim Vương ánh vàng (ch101)'],
  [105, 'Ta bế nàng vì nàng ngất, giữa sa mạc nóng, ta không thể để nàng nằm đó. Gió thổi mạnh, áo lụa của nàng trơn. Tay ta trượt, chạm vào chỗ không nên chạm. Một chút.', 'Mảnh Bát Bảo buộc sát thắt lưng nàng, dưới lớp áo lót. Ta mò tìm nút buộc, tay trượt, chạm vào chỗ không nên chạm. Nàng vung tay, ta đỡ, lại chạm thêm một lần. Rồi ta chặt gáy cho nàng ngất. Một chút.', 'CẦN DUYỆT: kể đúng ch101 (sờ khi gỡ Bát Bảo, rồi chặt gáy). Giữ nguyên câu đùa "Mềm."'],
  [105, '— Sau đó ta đặt nàng lại cho thị vệ của nàng. Họ nhìn ta như muốn xé xác nên ta rút lui, mang theo mảnh Bát Bảo.', '— Sau đó ta đặt nàng nằm xuống cát, gỡ mảnh Bát Bảo rồi rời đi. Thị vệ của nàng nhìn ta như muốn xé xác, nhưng không ai dám động.', 'CẦN DUYỆT: ch101 hắn đặt nàng xuống cát, không giao cho thị vệ'],
  [106, 'thì đó là chữ ký của cha ta. Không ai bác được.', 'thì đó là ấn gia chủ do thúc phụ đóng thay sau khi cha ta mất. Không ai bác được.', 'Khoản vay do thúc phụ ký sau khi cha mẹ nàng tử trận'],
  [109, 'Hắn ngồi mài đao ở đó mười năm.', 'Ông ấy ngồi mài đao ở đó hơn hai mươi năm.', 'ch110: ông già khắc dấu đã ở đó hơn 20 năm'],

  // ===== ch114–121 =====
  [114, P('— Ở phòng khách ngươi nói "ta trả ngay". Ta nói "chưa". Lần này ta trao. — Giọng nàng nhỏ nhưng rõ. — Ta trao rồi thì không đòi lại.'), P('— Ở phòng trọ ngươi nói "ta trả ngay". Ta nói "chưa". Lần này ta trao. — Giọng nàng nhỏ nhưng rõ. — Ta trao rồi thì không đòi lại.'), 'ch105 nói chuyện ở phòng trọ của Kiệt'],
  [114, P('— Canh tư. Ông thợ kiếm sẽ đến lúc canh ba. Ngươi nghỉ một chút.'), P('— Canh ba ông thợ kiếm sẽ đến, trước canh năm phải trả bản chính về chỗ cũ. Ngươi nghỉ một chút.'), 'Câu giờ giấc lộn xộn (canh tư rồi lại canh ba)'],
  [116, 'Sáng nay lúc đi tuần, khi tàu nghỉ trưa, thần có nghe được', 'Trưa nay, lúc tàu nghỉ, thần có nghe được', '"Sáng nay" và "nghỉ trưa" mâu thuẫn'],
  [117, 'đôi song liềm cực bén đạt đến Linh cấp.', 'đôi song liềm cực bén đạt đến Huyền cấp.', 'Thang phẩm cấp không có "Linh cấp"'],
  [117, P('✦ ✦ ✦') + '<p>"Lục lão đầu, đánh nhanh rút gọn thôi.', P('✦ ✦ ✦') + P('Sáng hôm sau tàu cập bến. Hy Đen đi trước một bước vào thành dò tin Vũ Hán, để bốn cận vệ hộ tống Tô Vũ và Sung Kê theo đường núi phía sau. Đến một khoảng rừng thưa, hai lão giả chặn ngang đường: một kẻ hỏa khí hừng hực, kẻ kia áo nâu đất, khí tức Thổ Hành Sơn nặng như núi. Cả hai đều là Thượng Vương. Kinh Ê Môn rút kiếm quát hỏi danh tính, Kan còn chửi thêm mấy câu, nhưng hai lão chẳng buồn đáp.') + '<p>"Lục lão đầu, đánh nhanh rút gọn thôi.', 'CẦN DUYỆT: trận phục kích nhảy vào không có đoạn dẫn; thêm 1 đoạn'],
  [118, 'Ông rút song kiếm, chém tới từ xa.', 'Ông rút song đao, chém tới từ xa.', 'Hy Đen dùng song đao (các đoạn sau)'],
  [118, 'chỉ có di chứng là một tháng không thể vận dụng linh lực. Nhưng với họ điều này chẳng quan trọng,', 'chỉ có di chứng là qua trận này sẽ mất linh lực suốt một tháng. Nhưng với họ điều này chẳng quan trọng,', 'Cả 4 người đánh ngay đêm đó nên di chứng phải đến sau trận'],
  [118, 'Một tên đeo mặt nạ hình khuôn mặt khóc', 'Một tên đeo mặt nạ hình khuôn mặt cười', 'ch119 gọi là "mặt nạ cười"'],
  [120, P('Keng! Thu thập thêm 1 mảnh Bát Bảo (2/8).'), P('Keng! Thu thập thêm 1 mảnh Bát Bảo (4/8).'), 'Đếm mảnh: ch78 1, ch98 quà tiệc 2, Cung gia 3, họ Hy 4'],
  [120, '"Cộng mảnh này là hai."', '"Cộng mảnh này là bốn."', 'Đếm mảnh Bát Bảo'],
  [121, P('Bát Bảo (2 mảnh) - Đế'), P('Bát Bảo (4 mảnh) - Đế'), 'Đếm mảnh Bát Bảo'],
  [121, P('✦ ✦ ✦') + '<p>Tạm gác chuyện nhiệm vụ,', P('Keng! Nhiệm vụ Giải cứu Nhật Quốc: hoàn thành giai đoạn tìm hiểu sự việc. Thưởng: 10 triệu tiền điện thoại, một pháp bảo Huyền cấp chỉ định, 3 lần lật hình.') + P('✦ ✦ ✦') + '<p>Tạm gác chuyện nhiệm vụ,', 'TÙY CHỌN: phần thưởng nhiệm vụ ch101 hiện trong bảng mà chưa có thông báo hoàn thành'],

  // ===== ch122–136 =====
  [124, 'chiếc mặt nạ Lâm Chung dùng trong Tân Tinh Chiến, đeo lên mặt.', 'chiếc mặt nạ Lâm Chung mua ở sạp ven đường, loại fan vẫn đeo, đeo lên mặt.', 'Mặt nạ thật chỉ dùng một lần (đã sửa ở 51–100)'],
  [125, 'mở lại các thùng bọc vải đen,', 'mở lại mấy thùng hàng Giang gia gửi,', 'ch124 chỉ có 1 thùng bọc vải đen và bị cấm chạm'],
  [126, 'Hắn ngồi nghĩ suốt đêm qua, dưới tấm chăn mỏng nhớ lại từng đòn đánh', 'Đêm qua tính sổ với Ngọc Linh xong, hắn ngồi tựa vách, nhớ lại từng đòn đánh', 'Đêm qua hắn đếm sổ với Ngọc Linh, chăn thì đắp cho nàng'],
  [126, 'rồi cắn răng thử thêm mấy ngày liền. Càng thử càng sai, càng sai càng cố, ép bản thân tưởng tượng từng bước chân, từng nhịp xoay. Đến đêm thứ hai,', 'rồi cắn răng thử suốt ngày hôm ấy. Càng thử càng sai, càng sai càng cố, ép bản thân tưởng tượng từng bước chân, từng nhịp xoay. Đến khi trời tối,', 'Chỉ thuê phòng 2 ngày, không thể "mấy ngày liền"'],
  [128, 'Kho hàng nhỏ phía sau quán Ngọc Linh, nơi Ngọc Linh chỉ cho hắn trên bản đồ, đã bị dọn sạch.', 'Kho hàng nhỏ phía sau quán Ngọc Linh, nơi hắn từng vác mười thùng hàng, đã bị dọn sạch.', 'Kho trên bản đồ là kho gần cấm địa, không phải kho sau quán'],
  [128, 'nơi ngày hôm qua còn có túp lều vá lưới bên kè đá.', 'nơi mấy hôm trước còn có túp lều vá lưới bên kè đá.', 'Hắn đã ở phòng kín 2 ngày'],
  [132, '"Chủ nhân ngồi vẽ đã bốn canh giờ."', '"Chủ nhân ngồi vẽ đã hai canh giờ."', 'Về nhà hoang lúc bình minh, xong trước trưa'],
  [132, 'còn đúng một Đại Na Di Phù nữa trong ngăn kín,', 'ngăn kín đựng Đại Na Di Phù giờ trống trơn,', 'ch131: đã dùng "tấm bùa cuối cùng"'],
  [132, '"Ngọc Lâm Chung này, rất có thể chính là Lâm Chung đã khiến cả đấu trường chấn động."', '"Kẻ bị truy nã không phải một tên fan đeo mặt nạ nhái. Ngọc Lâm Chung này rất có thể chính là quán quân thật, kẻ đã khiến cả đấu trường chấn động."', 'Tên dự thi đã là Ngọc Lâm Chung nên câu suy luận cũ vô nghĩa'],
  [132, 'Không ai được tiết lộ rằng Ngọc Lâm Chung và Lâm Chung là một.', 'Không ai được tiết lộ rằng kẻ bị truy nã là quán quân Tân Tinh thật, không phải fan đeo mặt nạ.', 'Như trên'],
  [133, 'Hắn đã đếm đủ đêm qua để nhận ra nó.', 'Hắn đã đếm đủ sáng nay để nhận ra nó.', 'Hắn nghiên cứu Đa Ưng buổi sáng (ch132)'],
  [133, '"Cả đêm," Kiệt đáp. "Bốn canh giờ."', '"Cả buổi sáng," Kiệt đáp. "Hai canh giờ."', 'Như trên'],
  [135, 'bốc hơi chậm trong buổi bình minh.', 'bốc hơi chậm dưới bầu trời vừa hửng lại.', 'Trận đánh từ trưa, trời tối do trăng đen'],
  [135, 'Kinh Ê Môn đứng dậy khi trời đã sáng hẳn.', 'Kinh Ê Môn đứng dậy khi mây đen đã tan hẳn.', 'Như trên'],
  [135, 'nhìn thấy cột sáng đêm qua, đã đến.', 'nhìn thấy cột sáng xé mây, đã đến.', 'Như trên'],
  [136, 'Một lần trên tường thành, một lần trong cấm địa.', 'Một lần khi lần ra lô hàng bột dẫn thú, một lần trong cấm địa.', 'Lúc thú triều đánh tường thành, Kiệt đang ở phòng cách tuyệt'],
  [136, 'Nàng rẽ vào một con hẻm nhỏ phía sau quán, đến trước một căn nhà gỗ thấp, mái đã sập một nửa, cửa vẫn mở.', 'Nàng đi xuống cuối phố, tới chỗ túp lều vá lưới bên kè đá ngày trước. Giờ chỉ còn mấy cây cột tre và nửa mái lá sập, cửa trống hoác.', 'ch125/128: ông lão đánh cá ở túp lều bên kè đá, đã sập'],
  [136, '"Sáng sớm cầm đòn gánh ra bến, bảo sửa xong cái cầu tàu cho kịp phiên chợ. Chiều người ta khiêng về." Ngón tay nàng siết vào vạt áo. "Ta nợ Giang gia vì cái cầu tàu đó.', '"Năm ấy cũng có thú triều. Anh ấy ra tường thành vác đá chặn cổng. Chiều người ta khiêng về." Ngón tay nàng siết vào vạt áo. "Ta còn nợ Giang gia khoản sửa quán anh ấy để lại.', 'ch125: chồng chết khi vác đá ở tường thành; nợ là tiền sửa quán'],

  // ===== ch137–148 =====
  [137, P('Truy Hồn. Quà đi kèm bản nâng cấp. Chưa kích hoạt.'), P('Truy Hồn, tầng cuối. Quà đi kèm bản nâng cấp, mở thêm cho hồn kỹ Truy Hồn sẵn có. Chưa kích hoạt.'), 'Truy Hồn đã có trong bảng hồn kỹ từ ch78'],
  [141, 'Hồ sơ mất tích của một cậu bé năm tuổi, bốn năm trước,', 'Hồ sơ mất tích của Hoàng Liên Kiệt, bốn năm trước,', 'Tuổi trong hồ sơ không khớp tuổi Kiệt'],
  [143, 'Ở tầng trên cùng, cạnh một chiếc đe lớn,', 'Ngay cạnh lối ra lồng sắt, bên một chiếc đe lớn,', '"Tầng thứ mười, nơi tận cùng" mà lại "tầng trên cùng"'],
  [143, 'kéo cả hai xuống khu nghiên cứu tầng bảy,', 'kéo cả hai lên khu nghiên cứu tầng bảy,', 'Từ tầng mười (tận cùng) lên tầng bảy'],
  [145, 'Và ở Phi Đại Lục, một cái tên Long tộc mới', 'Và ở Đại Dương Đại Lục, một cái tên Long tộc mới', 'Long tộc thuộc Đại Dương Đại Lục'],
  [148, P('"Ba mươi vạn linh thạch, kèm phần thưởng của thương hội. Ai bắt được hắn sống thì nhận."'), P('"Ba nghìn vạn linh thạch, kèm phần thưởng của thương hội. Ai bắt được hắn sống thì nhận."'), 'ch124 lệnh truy nã: ba nghìn vạn'],
  // ===== Thống nhất tên + bậc kỹ năng =====
  [121, P('Tam Hợp Chưởng tầng 1 - Trung Địa'), P('Tam Hợp Chưởng tầng 1 - Hoàng'), 'Khớp bảng ch78/98 (Hoàng)'],
  [69, '<p>Lê Hoàng Anh Vũ, con cháu', '<p>Lê Anh Hoàng Vũ, con cháu', 'Thống nhất tên theo ch148+: Lê Anh Hoàng Vũ'],
  [69, '"Lê Hoàng Anh Vũ. Sẽ tính sau."', '"Lê Anh Hoàng Vũ. Sẽ tính sau."', 'Thống nhất tên'],
  [78, 'Không phải tên Lê Hoàng Anh Vũ thì', 'Không phải tên Lê Anh Hoàng Vũ thì', 'Thống nhất tên'],
  [78, 'bên ngoài trường, Lê Hoàng Anh Vũ đang', 'bên ngoài trường, Lê Anh Hoàng Vũ đang', 'Thống nhất tên'],
  [82, 'Lê Hoàng Anh Vũ và em trai Hoàng', 'Lê Anh Hoàng Vũ và em trai Hoàng', 'Thống nhất tên'],
];
