# Tổng hợp sửa sạn ch0–300 (truyện 7: Điện thoại thần kỳ ở tu chân giới)

Tất cả đã đẩy lên DB (story_id 7, số chương DB = số chương truyện + 1). Tổng **449 mục** sửa theo bản duyệt, cộng **13 chỗ** tính lại bảng điểm vòng 3 (ch91–94), trên **209 chương**.

Quy tắc chung: không đụng cảnh H, câu đùa tình dục, góc tác giả; giữ nguyên số hạng trong chú thích ảnh. Mỗi dòng bên dưới là ghi chú ngắn; chữ cũ/chữ mới đầy đủ nằm trong file SUA của từng đợt.

## Tổng quan theo đợt

| Đợt | Số mục | Số chương có sửa | Báo cáo soi | Bản sửa chi tiết | Commit |
|---|---:|---:|---|---|---|
| 0–50 | 113 | 39 | [SOI_SAN_0_50.md](SOI_SAN_0_50.md) | [SUA_0_50_DUYET.md](SUA_0_50_DUYET.md) | [9263599](https://github.com/trungkien492004-sys/truyen/commit/9263599) |
| 51–100 | 83 + 13 (bảng điểm) | 40 | [SOI_SAN_51_100.md](SOI_SAN_51_100.md) | [SUA_51_100_DUYET.md](SUA_51_100_DUYET.md) | [bebf7cb](https://github.com/trungkien492004-sys/truyen/commit/bebf7cb) |
| 101–150 | 76 | 41 | [SOI_SAN_101_150.md](SOI_SAN_101_150.md) | [SUA_101_150_DUYET.md](SUA_101_150_DUYET.md) | [c1b968b](https://github.com/trungkien492004-sys/truyen/commit/c1b968b) |
| 151–200 | 52 | 29 | [SOI_SAN_151_200.md](SOI_SAN_151_200.md) | [SUA_151_200_DUYET.md](SUA_151_200_DUYET.md) | [a0c7e31](https://github.com/trungkien492004-sys/truyen/commit/a0c7e31) |
| 201–250 | 63 | 33 | [SOI_SAN_201_250.md](SOI_SAN_201_250.md) | [SUA_201_250_DUYET.md](SUA_201_250_DUYET.md) | [cb0d598](https://github.com/trungkien492004-sys/truyen/commit/cb0d598) |
| 251–300 | 62 | 33 | [SOI_SAN_251_300.md](SOI_SAN_251_300.md) | [SUA_251_300_DUYET.md](SUA_251_300_DUYET.md) | [dff8bd0](https://github.com/trungkien492004-sys/truyen/commit/dff8bd0) |

Script áp dụng của từng đợt: `scripts/_sNN_edits.js` (danh sách sửa) và `scripts/_sNN_check.js` (kiểm khớp); bảng điểm vòng 3: `scripts/_s100_score.js`, `scripts/_s100_score_apply.js`.

## Chương 0–50

Báo cáo: [SOI_SAN_0_50.md](SOI_SAN_0_50.md) · Bản sửa chữ cũ/chữ mới: [SUA_0_50_DUYET.md](SUA_0_50_DUYET.md) · Commit: [9263599](https://github.com/trungkien492004-sys/truyen/commit/9263599)

| Chương | Số chỗ | Đã sửa |
|---:|---:|---|
| 0 | 2 | ch0 mốc Lập Hạ; tóc Thiều vắt trái |
| 1 | 1 | khớp ch2 |
| 2 | 4 | quà tân thủ + thang phẩm cấp; thiếu chữ "hơi"; bỏ time-skip lặp; Saitama 10km |
| 3 | 1 | na di phù 5 |
| 4 | 1 | thông báo hoàn thành NV2 |
| 5 | 1 | na di phù 5 |
| 8 | 2 | khớp ch19 đủ tiền nâng cấp; chưa ai biết tên A Sửu |
| 10 | 4 | na di phù 5; thiếu Thần Thức; thiếu Mị Ảnh Yêu Hồ; Kiệt tự gọi "hắn" |
| 11 | 1 | Siêu Xayda mở khóa |
| 12 | 1 | Kiệt chưa xưng tên |
| 13 | 1 | chưa lấy được hoa |
| 15 | 1 | Huyên họ Hồ |
| 16 | 1 | di chứng Siêu Xayda |
| 19 | 1 | tiến độ NV đệ tử |
| 20 | 8 | 1,6tr − 1,5tr − 50k Euro; nguồn gốc công pháp song tu; quà 2/2; Lạc Long Quân → Lạc Thần (chỉ có 1 chỗ trong toàn truyện); Kiệt chưa luyện song tu; giải thích dời địa điểm đấu giá; chưa ai biết tà giáo + câu cụt; ch8 tự nhận 23 phân |
| 21 | 1 | Kiệt chưa từng gặp Hoài Linh |
| T22 | 1 | tiêu đề |
| 22 | 1 | phòng 111 là Thiều+Ngọc |
| 23 | 1 | nêu món áp trục |
| 24 | 1 | Giả Trân là đầu bếp |
| 27 | 1 | Kiệt giữ lại bộ đồ bảo hộ |
| 28 | 1 | tóc Thiều vắt trái |
| 29 | 10 | cảnh giới Thiều/Ngọc; chính tả; khớp lời Lập Hạ kể ở p67; vị trí; chưa bật Siêu Xayda; giọng Lu; lặp câu; đếm; tóc Thiều vắt trái |
| 30 | 1 | Siêu Xayda không duy trì lâu |
| 31 | 6 | tầng; xưng hô Hạ; Rocket 2 người; khớp ch30 "chữ Tiếng Việt" |
| 32 | 4 | xưng hô Hạ; Kiệt Linh Sĩ 9; Rocket 2 người |
| 33 | 6 | Tím → Mun; xưng hô + Hạ chưa biết tên Siêu Xayda; nguồn kiếm đỏ |
| 34 | 2 | đoàn Rồng không bỏ ai; đếm 4+6=10 |
| 35 | 5 | chỉ có Rồng + Lạt là Linh Hoàng; Kiệt Linh Sĩ 9; phẩm cấp thần binh; tuổi mộ 600 |
| 36 | 6 | đếm lại; Tím → Mun; xưng hô Hạ; Hoán Linh Phù từ lật hình; tuổi mộ 600 |
| 38 | 2 | Tím → Mun; đếm lại |
| 39 | 3 | xưng hô Hạ; Kiệt xưng ta; khớp ch12 Lu xếp Huyền |
| 41 | 6 | chỉ còn Mun; Loon song tu; xưng hô Hạ; khớp p08 "hủy thiết bị định vị" |
| 42 | 6 | Loon song tu; xưng hô Hạ; nguồn phong ấn phù; 5 lá → ngũ giác; tuổi mộ 600; dáng Thiều |
| 43 | 3 | chỉ còn Mun |
| 44 | 5 | chỉ còn Mun; đếm lại; p23 là lời Rồng; tách lời Loon / Rồng; thống nhất con rồng |
| 47 | 6 | tu vi nhảy nhờ luyện Dị Hỏa; tu vi nhảy nhờ luyện Dị Kim; 10+30+20+~10 = 70 ngày; nguồn Dị Hỏa; đúng ngũ hành |
| 48 | 4 | nhân cách ác mắt đỏ (ch46); nguồn bùa ch49–50; nguồn bí kíp Mộc; quạt Thiều |
| 50 | 1 | quạt Thiều |

## Chương 51–100

Báo cáo: [SOI_SAN_51_100.md](SOI_SAN_51_100.md) · Bản sửa chữ cũ/chữ mới: [SUA_51_100_DUYET.md](SUA_51_100_DUYET.md) · Commit: [bebf7cb](https://github.com/trungkien492004-sys/truyen/commit/bebf7cb)

| Chương | Số chỗ | Đã sửa |
|---:|---:|---|
| 47 | 2 | ch78/82/85/98 đều ghi Võ Hoàng 1→2, nên luyện hỏa chỉ đưa Võ lên Võ Sĩ 6; luyện kim đưa Võ lên Võ Hoàng 1, khớp bảng ch78 (Võ Hoàng 1, 2%) |
| 52 | 1 | ch26 Giả Tạo trúng đạn ở ngực, không phải tay |
| 54 | 2 | ch53 p47 Kiệt đã bước ra khỏi phòng rồi; giờ là quay lại trả tiền; Lu đã biết và phạt ở ch53 p48–53 |
| 55 | 1 | Lúc này Hải chưa có Mộc (chỉ lấy được sau Tước Đoạt) |
| 58 | 3 | Sửu chưa được giới thiệu tên; Kiệt tự xưng tên; Khớp ch59 p08: 1500 + ~300 vào nhờ thế lực = gần 1800 |
| 59 | 1 | Luật chưa nêu mốc 100 điểm mà ch60–65 đều dùng |
| 60 | 1 | Không có nhiệm vụ Trộm Bảo nào |
| 61 | 1 | Khớp mô tả hiệu trưởng ở ch84 p100 |
| 63 | 1 | Sở Hùng vẫn đứng lại, nên không phải cả bảy người biến mất |
| 64 | 5 | ch63 p71 đã hút điểm Ngự Không, theo luật hắn phải bị truyền tống ngay; Nói với đám đàn em; Hút điểm đàn em, không phải Ngự Không lần hai;  |
| 65 | 2 | Thực tế Kiệt là Linh Hoàng; Phương Hồng tóc đỏ (ch68, ch76) |
| 66 | 2 | Mặt nạ dùng một lần, gương mặt do Kiệt tự vận linh lực đổi; không "bóc" ra được; (lộ thân phận 3/5: Huyên) |
| 67 | 2 | Thứ tự câu lệch: "đỏ mặt nói:" rồi chen hai câu kể; Dời "đỏ mặt nói:" xuống ngay trước lời thoại |
| 68 | 1 | Nêu tên cô giáo tóc đỏ |
| 69 | 5 | Lập Hạ thân với "Lâm Chung" mà chưa có cảnh lộ (4/5); Linh Vương cao hơn Linh Hoàng; Anh em Vinh cũng là tân sinh; Cả hai bên đều là tân sinh; Kiệt vẫn học ở học viện |
| 71 | 1 | Chuyển ảnh Râu Ria từ ch77 về đúng chỗ |
| 74 | 1 | Hai thầy trò gọi "Kiệt" mà chưa có ai nhìn thấu (5/5) |
| 75 | 1 | Hóa trang hải tặc hai lần liền |
| 76 | 1 | Mặt nạ chỉ dùng một lần |
| 77 | 1 | Ảnh Râu Ria lạc chỗ (đã chuyển về ch71) |
| 78 | 9 | Phương Hồng đã biết là Kiệt (ch74); cái nàng hỏi là bí mật sức mạnh; ; Lập Hạ không nhút nhát; Sửa chính tả "chướng" và rõ nghĩa; Bảng thiếu Tam Hợp Chưởng (dùng từ ch65); Thang phẩm cấp không có Vương; theo bảng ch98; Theo bảng ch98; Bảng thiếu vũ khí đang dùng |
| 79 | 1 | ch87 p74–75: Xuân Bắc chỉ Thượng Võ Sĩ, Kiệt cộng Linh+Võ cao hơn |
| T80 | 1 | Tiêu đề trống |
| 80 | 2 | Hải sinh 2001 (ch86); Hải chỉ biết tên "Kiệt" (ch56) |
| 81 | 1 | Linh Hoàng 4 vốn đã là Trung Hoàng; nêu số cụ thể |
| 82 | 3 | Đã phát hiện thiếu tim từ trước, không phát hiện lại; ; Ngay sau gọi là "người thanh niên" |
| 83 | 4 | Chuyển ảnh Lang Vương từ ch91 về; Thứ cần là tim Lang Vương; Mặt nạ chỉ dùng một lần; Lâm Vũ là địch của phe Diệp Thu |
| 84 | 3 | Mặt nạ da người phủ kín cả mặt, vô hình;  |
| 85 | 1 | ch98 ghi Linh Hoàng 8 (87%), 100% nghĩa là đã đầy cấp |
| 86 | 4 | Thiều đại diện Phi mà không có lời giải thích; Chuyển ảnh Hồ Ngọc Hà từ ch100 về; Giác Nguyên là hòa thượng (ch91);  |
| 89 | 1 | Mộc Tinh chỉ Linh Hoàng 10, chưa có Thần Lực |
| 90 | 1 | Câu lặp ngay sau câu trước |
| 91 | 4 | Ảnh Lang Vương lạc chỗ (đã chuyển về ch83); Chuyển ảnh Giác Nguyên từ ch98 về; tính lại bảng điểm vòng 3 Tân Tinh Chiến |
| 92 | 2 | Kiệt đã lộ Linh Hoàng 8; Đã tập luyện chung cả tháng (ch85) |
| 93 | 6 | tính lại bảng điểm vòng 3 Tân Tinh Chiến |
| 94 | 6 | Chuyển ảnh Thiều dung hợp từ ch97 về; tính lại bảng điểm vòng 3 Tân Tinh Chiến |
| 95 | 4 | Kiệt chưa từng gặp Diễm; Kiệt là học trò của đệ tử nàng;  |
| 97 | 2 | Lời thoại cụt đầu, thêm câu dẫn; Ảnh Thiều lạc chỗ (đã chuyển về ch94) |
| 98 | 5 | Ảnh Giác Nguyên lạc chỗ (đã chuyển về ch91); Lặp câu của hai đoạn trên; Bảng thiếu Tam Hợp Chưởng (dùng ngay trong chương này); Bảng thiếu vũ khí (Ki kiếm dùng ngay trong chương); Sau này nói "phù chú đang dần mất" mà chưa ai dán phù |
| 100 | 1 | Ảnh Hồ Ngọc Hà lạc chỗ (đã chuyển về ch86) |

## Chương 101–150

Báo cáo: [SOI_SAN_101_150.md](SOI_SAN_101_150.md) · Bản sửa chữ cũ/chữ mới: [SUA_101_150_DUYET.md](SUA_101_150_DUYET.md) · Commit: [c1b968b](https://github.com/trungkien492004-sys/truyen/commit/c1b968b)

| Chương | Số chỗ | Đã sửa |
|---:|---:|---|
| 56 | 1 | ẢNH LẠC: đặt lại ở ch56, ngay chỗ nhân vật xuất hiện |
| 69 | 2 | Thống nhất tên theo ch148+: Lê Anh Hoàng Vũ; Thống nhất tên |
| 78 | 2 | Thống nhất tên |
| 82 | 1 | Thống nhất tên |
| 86 | 3 | ẢNH LẠC: đặt lại ở ch86, ngay chỗ nhân vật xuất hiện |
| 87 | 3 | ẢNH LẠC: đặt lại ở ch87, ngay chỗ nhân vật xuất hiện |
| 95 | 1 | ẢNH LẠC: đặt lại ở ch95, ngay chỗ nhân vật xuất hiện |
| 99 | 1 | ẢNH LẠC: đặt lại ở ch99, ngay chỗ nhân vật xuất hiện |
| 102 | 1 | ch101: bị sờ trước, rồi mới bị chặt gáy ngất |
| 104 | 2 | ẢNH LẠC: gỡ khỏi ch104 (thí sinh Tân Tinh); Nàng chưa biết tên hắn mà đã gọi "Hoàng" |
| 105 | 7 | ẢNH LẠC: gỡ khỏi ch105 (thí sinh Tân Tinh); Mốc thời gian: vụ cướp mới hôm kia; lời thú tội phải khớp ch101 (bắt 2 phe nộp túi, gỡ Bát Bảo ở thắt lưng nàng); nàng đã xưng là người Cung gia, nên chỉ có thể "không biết là đồ gia truyền"; Kích Kim Vương ánh vàng (ch101); kể đúng ch101 (sờ khi gỡ Bát Bảo, rồi chặt gáy). Giữ nguyên câu đùa "Mềm."; ch101 hắn đặt nàng xuống cát, không giao cho thị vệ |
| 106 | 2 | ẢNH LẠC: gỡ khỏi ch106 (thí sinh Tân Tinh); Khoản vay do thúc phụ ký sau khi cha mẹ nàng tử trận |
| 108 | 1 | ẢNH LẠC: gỡ khỏi ch108 (thí sinh Tân Tinh) |
| 109 | 2 | ẢNH LẠC: gỡ khỏi ch109 (thí sinh Tân Tinh); ch110: ông già khắc dấu đã ở đó hơn 20 năm |
| 110 | 1 | ẢNH LẠC: gỡ khỏi ch110 (thí sinh Tân Tinh) |
| 111 | 1 | ẢNH LẠC: gỡ khỏi ch111 (Hải luyện Mộc Thần Giáp ở ch56) |
| 112 | 1 | ẢNH LẠC: gỡ khỏi ch112 (Huyết Cát ở arc huyết giới) |
| 113 | 1 | ẢNH LẠC: gỡ khỏi ch113 (Tiêu Minh Hoa xuất hiện ở ch99) |
| 114 | 2 | ch105 nói chuyện ở phòng trọ của Kiệt; Câu giờ giấc lộn xộn (canh tư rồi lại canh ba) |
| 116 | 1 | "Sáng nay" và "nghỉ trưa" mâu thuẫn |
| 117 | 2 | Thang phẩm cấp không có "Linh cấp"; trận phục kích nhảy vào không có đoạn dẫn; thêm 1 đoạn |
| 118 | 3 | Hy Đen dùng song đao (các đoạn sau); Cả 4 người đánh ngay đêm đó nên di chứng phải đến sau trận; ch119 gọi là "mặt nạ cười" |
| 120 | 2 | Đếm mảnh: ch78 1, ch98 quà tiệc 2, Cung gia 3, họ Hy 4; Đếm mảnh Bát Bảo |
| 121 | 3 | Đếm mảnh Bát Bảo; TÙY CHỌN: phần thưởng nhiệm vụ ch101 hiện trong bảng mà chưa có thông báo hoàn thành; Khớp bảng ch78/98 (Hoàng) |
| 124 | 1 | Mặt nạ thật chỉ dùng một lần (đã sửa ở 51–100) |
| 125 | 1 | ch124 chỉ có 1 thùng bọc vải đen và bị cấm chạm |
| 126 | 2 | Đêm qua hắn đếm sổ với Ngọc Linh, chăn thì đắp cho nàng; Chỉ thuê phòng 2 ngày, không thể "mấy ngày liền" |
| 128 | 2 | Kho trên bản đồ là kho gần cấm địa, không phải kho sau quán; Hắn đã ở phòng kín 2 ngày |
| 132 | 4 | Về nhà hoang lúc bình minh, xong trước trưa; ch131: đã dùng "tấm bùa cuối cùng"; Tên dự thi đã là Ngọc Lâm Chung nên câu suy luận cũ vô nghĩa; Như trên |
| 133 | 2 | Hắn nghiên cứu Đa Ưng buổi sáng (ch132); Như trên |
| 135 | 3 | Trận đánh từ trưa, trời tối do trăng đen; Như trên |
| 136 | 3 | Lúc thú triều đánh tường thành, Kiệt đang ở phòng cách tuyệt; ch125/128: ông lão đánh cá ở túp lều bên kè đá, đã sập; ch125: chồng chết khi vác đá ở tường thành; nợ là tiền sửa quán |
| 137 | 3 | ẢNH LẠC: gỡ khỏi ch137 (vua chỉ mới được nhắc tên); ẢNH LẠC: đặt ảnh Ngọc Hoa Hương ở ch137, lúc nàng xuất hiện; Truy Hồn đã có trong bảng hồn kỹ từ ch78 |
| 138 | 1 | ẢNH LẠC: đặt ảnh Hoàng Liệt ngay lúc hắn xưng tên ở ch138 |
| 139 | 1 | ẢNH LẠC: gỡ ảnh Ngọc Hoa Hương ở đầu ch139 |
| 140 | 1 | ẢNH LẠC: gỡ ảnh Hoàng Liệt ở ch140 (giữa chương) |
| 141 | 1 | Tuổi trong hồ sơ không khớp tuổi Kiệt |
| 143 | 2 | "Tầng thứ mười, nơi tận cùng" mà lại "tầng trên cùng"; Từ tầng mười (tận cùng) lên tầng bảy |
| 144 | 1 | ẢNH LẠC: đặt lại ở ch144, lúc vua xuất hiện |
| 145 | 1 | Long tộc thuộc Đại Dương Đại Lục |
| 148 | 1 | ch124 lệnh truy nã: ba nghìn vạn |

## Chương 151–200

Báo cáo: [SOI_SAN_151_200.md](SOI_SAN_151_200.md) · Bản sửa chữ cũ/chữ mới: [SUA_151_200_DUYET.md](SUA_151_200_DUYET.md) · Commit: [a0c7e31](https://github.com/trungkien492004-sys/truyen/commit/a0c7e31)

| Chương | Số chỗ | Đã sửa |
|---:|---:|---|
| 155 | 2 | Hoàng Liên Sơn đã biết cháu còn sống (ch95–96, lệnh truy sát ch141); thứ bị lộ là nơi hắn đang ở; Như trên |
| 158 | 1 | Xuân Bắc về nhì vòng 1, Lục Tô cùng thi, không thể "chưa từng thấy" |
| 159 | 5 | Đến ch120 đã có 4 mảnh; Đếm mảnh Bát Bảo: 4 + 1 = 5; Đếm mảnh Bát Bảo: 6; Hai người vừa tự giới thiệu ngay trước đó; ch160 Lan Ngọc đứng chờ ở cổng bắc |
| 160 | 1 | Chỉ có Hải, Vy Vy, Thiều quay về |
| 161 | 3 | Đếm mảnh Bát Bảo (ch206 sau này cũng phải sửa theo: 7 mảnh, còn 1); Các chương khác viết "Siêu Xayda"; Tên gốc ở ch94–123: Hấp Tinh Pháp |
| 162 | 2 | MC vừa nói có 74 thí sinh; Tên kích ở ch61–121: Kích Kim Vương |
| 163 | 2 | Kích Kim Vương |
| 165 | 2 | Hấp Tinh Pháp; Tam Hợp Chưởng đã lên Ngũ Hợp Chưởng ở ch161 |
| 167 | 2 | ẢNH LẠC: đặt lại ở ch167, ngay lúc nhân vật xuất hiện; Kích Kim Vương |
| 168 | 1 | ẢNH LẠC: gỡ khỏi ch168 (Nạm Bân đã lộ mặt ở cuối ch167) |
| 174 | 1 | ch171 Lực đang hạng 18, vừa cướp điểm thì phải là lên hạng |
| 175 | 1 | ẢNH LẠC: đặt ảnh Nhunhi & Nhinhu ngay đoạn giới thiệu; sửa chính tả "Ninhu" -> "Nhinhu" |
| 176 | 1 | ẢNH LẠC: đặt lại ở ch176, ngay lúc nhân vật xuất hiện |
| 177 | 2 | ẢNH LẠC: đặt lại ở ch177, ngay lúc nhân vật xuất hiện; Chỉ có Nạm Bân, Văn Nam, Viên Quang |
| 180 | 6 | ẢNH LẠC: gỡ khỏi ch180 (chen giữa trận Kiệt – Thiên Phúc); "Kiệt đáp lại." mà không có lời đáp; Chiêu tên là Ngũ Hợp Quyền (ch168, 172); Ngũ Hợp Quyền; Tên hồn kỹ: Tản Hồn Chảm (ch161, 162) |
| 181 | 3 | ẢNH LẠC: đặt lại ở ch181, ngay lúc nhân vật xuất hiện; Pháp bảo của Vũ Anh là cái đầu lâu |
| 182 | 2 | ẢNH LẠC: đặt lại ở ch182, ngay lúc nhân vật xuất hiện; Danh hiệu đứng trước tên (ch165) |
| 183 | 1 | Minh Nhật là nam (ch197 gọi "hắn", ảnh: chiến binh giáp nặng) |
| 184 | 2 | ẢNH LẠC: đặt lại ở ch184, ngay lúc nhân vật xuất hiện; Tản Hồn Chảm |
| 187 | 1 | Hấp Tinh Pháp |
| 189 | 2 | Tên giải cũ là Tân Tinh Chiến; Như trên |
| 190 | 1 | ẢNH LẠC: gỡ khỏi ch190 (chen vào trận Âu Chiến – Thu Minh) |
| 192 | 1 | ẢNH LẠC: gỡ khỏi ch192 (chen vào ảo cảnh của Kiệt) |
| 193 | 2 | Hấp Tinh Pháp |
| 194 | 1 | ẢNH LẠC: gỡ khỏi ch194 (chen vào trận Vô Ảnh – Phương Mai) |
| 195 | 1 | ẢNH LẠC: gỡ khỏi ch195 (chen vào trận Hắc Đạt – Long Văn Lực) |
| 196 | 1 | ẢNH LẠC: gỡ khỏi ch196 (chen vào trận Minh Nhật – Anh Tuấn) |
| 197 | 1 | ẢNH LẠC: gỡ khỏi ch197 (hai bộ giáp được giới thiệu ở ch175) |
| 199 | 1 | ẢNH LẠC: gỡ khỏi ch199 (chen vào đoạn đánh xe đi Thảo Thi) |

## Chương 201–250

Báo cáo: [SOI_SAN_201_250.md](SOI_SAN_201_250.md) · Bản sửa chữ cũ/chữ mới: [SUA_201_250_DUYET.md](SUA_201_250_DUYET.md) · Commit: [cb0d598](https://github.com/trungkien492004-sys/truyen/commit/cb0d598)

| Chương | Số chỗ | Đã sửa |
|---:|---:|---|
| 201 | 3 | Tên chiêu: Hấp Linh Pháp → Hấp Tinh Pháp |
| 202 | 2 | Đoạn trên ghi bắn ba phát, câu sau lại thành mười phát; Đếm lại: 6 người giới thiệu + 5 người ở góc = 11, cộng Kiệt mới thành 12 |
| 203 | 1 | Tên chiêu: Hấp Linh Pháp → Hấp Tinh Pháp |
| 204 | 1 | Trận với Thiên Phúc đã cách hơn ba ngày |
| 206 | 6 | Bảng trạng thái: Siêu Sayda → Siêu Xayda; Bảng trạng thái: Tên chiêu: Hấp Linh Pháp → Hấp Tinh Pháp; Bảng trạng thái: Tán Hồn Chảm → Tản Hồn Chảm; Bát Bảo: 6 mảnh sau ch159, nhặt thêm 1 → 7; Bát Bảo: 6 mảnh sau ch159, nhặt thêm 1 → 7, còn 1; Hai người đang ở nhà trọ ven đường (p11), không phải trong lều |
| 207 | 1 | ẢNH LẠC: gỡ khỏi ch207 (ảnh Thành chủ đặt lúc mới tới địa phận, ông ta chưa xuất hiện) |
| 208 | 3 | Câu tự mâu thuẫn: "không có người trẻ" rồi "toàn trai tráng"; chương sau thanh niên trong làng vẫn đánh cướp; Ông lão chưa hề nói "hai mươi ngày"; Đi kèm câu hỏi ở trên |
| 209 | 3 | Còn 19 ngày mới tới hạn, đây là đợt "nhắc nợ"; Lẫn đại từ (Kiệt quay tên cầm roi); Tam Hợp Chưởng đã thành Ngũ Hợp Chưởng từ ch161 |
| 210 | 2 | Đã lên Ngũ Hợp (ch211 cũng dùng Ngũ Hợp Quyền); Kiệt đã Vương cấp, Hằng Đại Thượng Vương: cùng đại cảnh giới |
| 211 | 2 | Thân pháp trong bảng là Huyễn Di Pháp; Thiên Phúc không phải Thần cấp |
| 212 | 3 | Tên chiêu trong bảng là Ngàn Dây Trợ Lực; Tên chiêu: Hấp Linh Pháp → Hấp Tinh Pháp; Ki Kiếm vốn đã cấp Huyền (bảng ch206), nuốt xương phải lên Địa |
| 213 | 1 | Theo mục trên |
| 214 | 3 | ẢNH LẠC: đặt lại ở ch214, lúc Thành chủ ra tiếp Kiệt; Viết hoa tên hãng; Kiệt nói "Ngày mai ta rời đi", thành chủ hẹn "ngày mai sắp xếp", nhưng truyện cho đi luôn trong ngày |
| 217 | 1 | Lâm Mưu là nam (mèo đen béo, "hắn") |
| 219 | 1 | Tên thân pháp |
| 221 | 2 | Tên thân pháp; Cùng đoạn gọi là Ma Chủng |
| 222 | 2 | Tên chiêu của Ki Kiếm (ch141, ch212); Võ kỹ là Thôi Tâm Chưởng Pháp |
| 226 | 1 | Tên chiêu |
| 228 | 6 | Bảng trạng thái: Siêu Xayda; Bảng trạng thái: Tên chiêu: Hấp Linh Pháp → Hấp Tinh Pháp; Bảng trạng thái: Tản Hồn Chảm; Bát Bảo: 7 mảnh (theo ch206); Hành trang thiếu mảnh Hỏa Ngọc Lân tộc trưởng tặng ở ch210; Ki Kiếm đã lên Địa cấp ở ch212 |
| 233 | 1 | Kiệt đã thấy Vũ Hán ở thọ yến (ch112), không phải lần đầu |
| 234 | 1 | ch112 tả Vũ Hán ngoài năm mươi, vai rộng, râu cắt gọn, không cao |
| 235 | 3 | Viết hoa đầu câu thoại; Tên bí thuật |
| 237 | 1 | Kiệt vừa sáng tạo công pháp phòng ngự Thiên Phong (ch232) mà lúc dốc hết phòng ngự lại không dùng |
| 238 | 1 | ẢNH LẠC: đặt lại ở ch238, cạnh ảnh Đinh Quyền, lúc bộ ba khủng bố xuất hiện |
| 239 | 1 | ẢNH LẠC: gỡ khỏi ch239 (đang ở cảnh họp phe Lãnh Di) |
| 240 | 1 | ẢNH LẠC: gỡ khỏi ch240 (đang ở cảnh Long tộc) |
| 242 | 1 | Thiếu chữ trong tên |
| 244 | 2 | ẢNH LẠC: đặt lại ở ch244, ngay danh sách chỉ huy Tượng tộc, Miêu tộc; Viết hoa đầu câu thoại |
| 245 | 3 | ẢNH LẠC: gỡ khỏi ch245 (đang ở cảnh Kiệt ăn cơm với Pháp Y); Viết hoa đầu câu thoại |
| 246 | 2 | ẢNH LẠC: gỡ khỏi ch246 (đang ở cảnh Tam Hải dạy thiên phú); Đảo chữ |
| 247 | 1 | Tam Hải là luyện khí sư, không phải giả kim |
| 249 | 2 | Lỗi chính tả người → ngươi; Viết hoa đầu câu thoại |
| 250 | 1 | Thừa dấu chấm |

## Chương 251–300

Báo cáo: [SOI_SAN_251_300.md](SOI_SAN_251_300.md) · Bản sửa chữ cũ/chữ mới: [SUA_251_300_DUYET.md](SUA_251_300_DUYET.md) · Commit: [dff8bd0](https://github.com/trungkien492004-sys/truyen/commit/dff8bd0)

| Chương | Số chỗ | Đã sửa |
|---:|---:|---|
| 251 | 1 | viết hoa đầu câu thoại |
| 252 | 3 | viết hoa đầu câu thoại; thống nhất tên Sasaki |
| 253 | 1 | thêm đoạn nối giữa ch252 và ch253 (dịch bệnh, quân tới, Kiệt–Thiều lên trên, Hắc Đạt cầm lọ kháng nguyên giả quay phe) |
| 254 | 1 | "các Gift" là từ lạ, đám này là lũ khổng lồ |
| 255 | 1 | Phương Tuấn không có hai đầu; hai con voi gầm |
| 257 | 1 | chú thích ảnh: Nanh Bạc mang huyết mạch Hổ Nanh Kiếm |
| 258 | 1 | thống nhất tên Hắc Miêu |
| 259 | 1 | chỉ huy Tượng tộc là Tượng Lí (ch244) |
| 261 | 5 | thống nhất tên Hắc Miêu |
| 262 | 1 | vừa dính bẫy khói độc ở đoạn trước |
| 263 | 2 | tên chiêu Thất Hợp Chưởng (ch232) |
| 267 | 4 | Ngọ Đình Khương trấn tầng sáu; Linh Thánh cấp 6 = Trung Thánh; bỏ đoạn cuối lặp nguyên văn đầu ch268 |
| 268 | 1 | Ngọ Đình Khương trấn tầng sáu |
| 273 | 2 | nhóm một chỉ có 7 người (18 = 7 + 11); nhóm một chỉ có 7 người |
| 276 | 3 | tên trên bảng xếp hạng; đếm đủ bốn người; ẢNH LẠC: đặt lại ở ch276, ngay dòng Hạng 35 trên bảng |
| 278 | 1 | bạn cùng phòng Hải Yến là Phù Dung tóc nâu (ch274) |
| 279 | 1 | bỏ đoạn hậu cần lắp lệch (Nhật ra trước, Ánh Ngọc về bàn lẩu) để "Cùng lúc đó, ở bữa tiệc" thành đoạn riêng; không đụng cảnh nóng |
| 280 | 1 | ẢNH LẠC: gỡ khỏi ch280 (cảnh khác) |
| 282 | 1 | cấp tối đa là 9 |
| 283 | 1 | thiếu ngoặc mở thoại |
| 285 | 3 | đã giới thiệu là "tên mắt lé"; ẢNH LẠC: đặt lại ở ch285, lúc cặp sinh đôi bước vào |
| 286 | 1 | ẢNH LẠC: gỡ khỏi ch286 (cảnh diễn kịch) |
| 288 | 3 | tên Lăng Lệ (ảnh + chú thích); viết hoa tên chiêu |
| 289 | 1 | gõ nhầm (theo duyệt) |
| 291 | 2 | Lăng Ben còn sống gác cửa ở ch294, Lăng Hàn không có; Bảo Nhật chỉ đánh Lăng Lệ (ch288); ẢNH LẠC: ch291 là cảnh Lăng Duệ lên tiếng, đổi ảnh Lăng Ben thành ảnh Lăng Duệ |
| 292 | 1 | chính tả |
| 294 | 3 | Lăng Ben do Kiệt tự đánh nát; Kị Sĩ đang chặn Minh Thuận; ẢNH LẠC: gỡ khỏi ch294 (cảnh Minh Dự, Lăng Duệ không có mặt); ẢNH LẠC: đặt lại ở ch294, lúc Lăng Ben gác cửa phòng cấm |
| 295 | 4 | đã lên Ngũ Hợp từ ch161; thống nhất cách viết Kị Sĩ; viết hoa tên chiêu |
| 296 | 4 | chính tả; lúc này Bảo Nhật đang điều khiển cơ thể; khớp tiêu đề và câu "Mất ba ngày"; Bảo Nhật xưng "em" với sư phụ |
| 297 | 1 | ẢNH LẠC: đặt lại ở ch297, lúc Thiên Uyên lần đầu xuất hiện |
| 298 | 4 | gõ nhầm (theo duyệt); Kiệt ở ký túc xá Ẩn Môn; chương sau là kỳ thi, chưa phải lễ; ẢNH LẠC: gỡ khỏi ch298 (giữa cảnh Kiệt và Bảo Nhật trong tiềm thức) |
| 299 | 1 | ẢNH LẠC: đặt lại ở ch299, lúc Anh Minh xuất hiện |
| 300 | 8 | wiki: đủ tám đại cảnh giới; wiki: khớp ch298; wiki: tên hồn kỹ ch298; wiki: tên bang; wiki: Huyết Ấn; wiki: đã hấp thụ Lôi Thần Hài lên 5 sao; ẢNH LẠC: gỡ khỏi ch300 (chương wiki) |
