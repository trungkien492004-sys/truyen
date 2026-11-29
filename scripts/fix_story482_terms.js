// Chuẩn hóa tên riêng / thuật ngữ truyện 482 theo BANG_LOI_DICH_482_483.xlsx
// Dùng: require() để lấy fixText(text, chapterNumber, chapterContent)
const B = '(?<![\\p{L}\\p{N}])';
const E = '(?![\\p{L}\\p{N}])';
const w = (s, to) => [new RegExp(B + '(?:' + s + ')' + E, 'gu'), to];
const r = (re, to) => [re, to];

// ---------- 1. Tên đạo cụ (trong ngoặc) – chạy trước để không bị luật tên chung đụng vào ----------
const br = (names, to) => [new RegExp('\\[\\s*(?:' + names + ')\\s*\\]', 'gu'), '[' + to + ']'];
const ITEMS = [
  br("Fear Torch|Terror Torch|Ngọn đuốc khủng bố", 'Ngọn đuốc sợ hãi'),
  br("Rage Spray", 'Bình xịt thịnh nộ'),
  br("Shadow's Corner", 'Góc bóng tối'),
  br("Máy\\W*phóng cá ác cảm|Bệ phóng cá ác ý", 'Súng bắn cá ác cảm'),
  br("Kính nhìn trộm tâm trí", 'Kính nhìn thấu tâm trí'),
  br("Ghi chú cổ xưa|Ghi chú cổ đại|Ghi chép cổ|Ghi chú cổ|Cổ ghi chú", 'Cổ Ký'),
  br("Quan tài điện tử của (?:ma mạng|Ghost Ghost)", 'Quan tài điện tử của Ma Mạng'),
  br("Vòng cầu nguyện nước", 'Vòng cổ cầu nguyện nước'),
  br("Must Hit Revolver|One[ -]Hit Revolver|Sure Revolver", 'Súng lục bách phát bách trúng'),
  br("Lian Shan Zhu|Lianshanzhu|Lianshan Cast", 'Liên Sơn Chú'),
  br("Masque", 'Mặt nạ'),
  br("Quick Knife|[Dd]ao nhanh", 'Đao nhanh'),
  br("Endless Madness|Endless Crazy", 'Điên cuồng vô tận'),
  br("[Kk]hông gian chống đỡ|Không gian vật phẩm|Prop Space|[Kk]hông gian đạo cụ", 'Không gian đạo cụ'),
  br("White Bone Streamer", 'Phướn Xương Trắng'),
  br("Bone Streamer", 'Phướn Xương'),
  br("Siren's Blessing", 'Phước lành của Hải Yêu'),
  br("Sage Crest", 'Huy hiệu Hiền Giả'),
  br("Grace", 'Ân Điển'),
  br("Earth Scroll", 'Địa Quyển'),
  br("Blank Canvas", 'Tấm toan trắng'),
  br("Closed Mind", 'Tâm trí khép kín'),
  br("Human Cannon", 'Đại bác người'),
  br("Kowtow", 'Khấu đầu'),
  br("Magic Poker", 'Bài ma thuật'),
  br("Meteor Iron Order", 'Lệnh Sắt Sao Băng'),
  br("[Cc]hống đỡ|[Cc]hân chống|[Cc]hỗ dựa|[Vv]ật phẩm|[Pp]rops?", 'đạo cụ'),
  br("Dungeon|[Nn]gục tối|[Nn]gục ngục|bản sao", 'phó bản'),
];

// ---------- 2. Gia tộc / thành phố Bất Dạ ----------
const GIVEN = [
  ['Hỏa Lạc', 'Tianhuole|Huole|Huo Le|Hoắc Lê|Hoắc Lệ|Hoắc Nhạc|Hỏa Nhạc|Hỏa Lê|Fire Music|Fire Le|Firele'],
  ['Hỏa Hạnh', 'Tianhuoxing|Skyfire Apricot|Fire Apricot|Huoxing|Huo Xing|Fire Xing|Fire String'],
  ['Hỏa Minh', 'Tianhuoming|Skyfire Ming|Fire Ming|Huoming|Huo Ming|Hoắc Minh|Hổ Minh'],
  ['Hỏa Thụ', 'Fire Tree|Huoshu|Cây lửa'],
  ['Vĩnh Liên', 'Tianyonglian|Tian Yonglian|Tianyong Lian|Yonglian|Yongrei'],
  ['Vĩnh Thường', 'Tian Yongshang|Yongshang|Vĩnh Thương'],
];
// Biến thể mơ hồ (Hỏa Tinh có thể là sao Hỏa) – chỉ đổi khi đứng sau họ, hoặc chương đó đã có người này
const AMBIG = { 'Hỏa Hạnh': 'Hỏa Mai|Hỏa Hành|Hỏa Tinh|Hỏa Hưng|Hoắc Tinh|Hoắc Hành' };
const PREFIX = '(?:Evernight|Wuyetian|Buyetian|Fuyetian|Yetian|Everettian|Everday|Evereye|Nightless|Nonight|Night|Vô Dạ Thiên|Bất Dạ Thiên|Bất Diệt|Dạ Thiên|Đêm Thiên|Cửu Dạ|Cửu Thiên|Vô Đêm|Buye Tian|Buye|Wuye Tian|Wuye)';
const STRONG = '(?:Evernight|Wuyetian|Buyetian|Fuyetian|Yetian|Everettian|Everday|Evereye|Nightless|Vô Dạ Thiên|Buye Tian|Wuye Tian|Wuye)';

function fixFamily(t, chapterAll) {
  for (const [name, alts] of GIVEN) {
    const amb = AMBIG[name];
    const all = amb ? alts + '|' + amb : alts;
    // họ + tên
    t = t.replace(new RegExp(B + PREFIX + '(?:\\s+Sky)?\\s*(?:' + all + '|' + name + ')' + E, 'gu'), 'Bất Dạ Thiên ' + name);
    // tên đứng một mình
    t = t.replace(new RegExp(B + '(?:Sky\\s+)?(?:' + alts + ')' + E, 'gu'), name);
    if (amb) {
      const known = new RegExp(PREFIX + '(?:\\s+Sky)?\\s*(?:' + all + ')|' + alts, 'u').test(chapterAll);
      if (known) t = t.replace(new RegExp(B + '(?:' + amb + ')' + E, 'gu'), name);
    }
  }
  const rules = [
    r(/(?:[Tt]hành phố|[Tt]hành) (?:Evernight|Bất Dạ(?! Thiên))(?:\s+City)?(?![\p{L}])/gu, 'Bất Dạ Thành'),
    r(/(?<![\p{L}])Evernight City(?![\p{L}])/gu, 'Bất Dạ Thành'),
    r(/[Tt]hành phố [Kk]hông [Bb]ao [Gg]iờ [Nn]gủ/gu, 'Bất Dạ Thành'),
    r(new RegExp('(?:[Gg]ia tộc|[Gg]ia đình) ' + STRONG.replace(')', '|Dạ Thiên)') + '(?:\\s+Sky(?:\\s+Fire)?)?' + E, 'gu'), 'gia tộc Bất Dạ Thiên'),
    r(new RegExp(B + STRONG + '(?:\\s+Sky(?:\\s+Fire)?)?\\s+(?:Family|Clan|Tộc|Gia)' + E, 'gu'), 'gia tộc Bất Dạ Thiên'),
    r(new RegExp(B + STRONG + '(?:\\s+Sky(?:\\s+Fire)?)?' + E, 'gu'), 'Bất Dạ Thiên'),
    r(/(?<![\p{L}])(?<!(?:Bất|Vô) )Dạ Thiên(?![\p{L}])/gu, 'Bất Dạ Thiên'),
    r(/(?<![\p{L}])Sky Fire(?![\p{L}])/gu, 'Thiên Hỏa'),
    r(/Bất Dạ Thiên(?:\s+Bất Dạ Thiên)+/gu, 'Bất Dạ Thiên'),
    r(/(?<![\p{L}])Bất Dạ Thiên City(?![\p{L}])/gu, 'Bất Dạ Thành'),
    r(/^gia tộc Bất Dạ Thiên/gu, 'Gia tộc Bất Dạ Thiên'),
    r(/([.!?…]["”]?\s+|<p>["“]?)gia tộc Bất Dạ Thiên/gu, '$1Gia tộc Bất Dạ Thiên'),
  ];
  for (const [re, to] of rules) t = t.replace(re, to);
  return t;
}

// ---------- 3. Câu sượng cụ thể ----------
const PROSE = [
  r(/["“]?Fluoxetine, bà của bạn đang làm gì với đôi chân của mình vậy\?!["”]?/gu, '"Mẹ kiếp, Fluoxetine, chân cẳng cậu đang làm cái quái gì thế?!"'),
  r(/bà của (?:bạn|ngươi|mày)/gu, 'mẹ kiếp'),
  r(/"Lâm Ngự" Zhengse nói\./gu, 'Lâm Ngự nghiêm mặt nói.'),
  w('Zhengse', 'nghiêm mặt'),
  r(/bộ đồ hai dây/gu, 'quần yếm'),
  r(/(?:khuôn )?mặt (?:có )?chữ Trung Quốc/gu, 'khuôn mặt chữ điền'),
  r(/Zhin không ngờ lại gặp em ở đây\.\.\.\s*(?:<\/p><p>)?\s*Xem ra em cũng rất có tâm đó May!/gu, 'Thật không ngờ lại gặp cậu ở đây... Xem ra cậu cũng rất để tâm đấy, Tháng Năm!'),
  r(/['‘"“]Fern['’"”], tức là ['‘"“]dương xỉ['’"”] của cây dương xỉ/gu, "'Dương Xỉ', tức là cây dương xỉ"),
  // lệch cặp ngoặc [ … 】
  r(/\[([^\[\]【】<>]{1,200})】/gu, '【$1】'),
];

// ---------- 4. Tên riêng ----------
const NAMES = [
  w('Fu Luoyi', 'Phó Lạc'), w('Fu Luo|Fulo|Fuluo|Phù Lạc|Phó Lạc', 'Phó Lạc'),
  r(/[Cc]hị Fu(?![\p{L}])(?!-)/gu, 'chị Phó'), w('Lao Fu|Lão Fu', 'Lão Phó'),
  w('Forpolo|Forbolo|Forpollo', 'Phúc Nhĩ Ba Lạc'),
  w('Li Nian|Lý Niệm', 'Lê Niệm'), w('Anian', 'A Niệm'),
  w('Li Hua|Lihua', 'Lý Hoa'),
  w('Qian Huân|Qianhuan|Qian Huan|Thiên Hoàn', 'Thiên Huyễn'),
  w('Liangye|Liang Ye|Ryoye', 'Lương Dạ'),
  w('Xiba|Nishiba|Nishipachi', 'Tây Bát'),
  w('Lão Chinh|Lão Chính|Lao Zheng', 'Lão Trịnh'),
  w('Zhu Ming', 'Chu Minh'),
  w('Ayu', 'A Ngư'),
  w('Zhi Geng|Zhigeng|Chí Canh|Trí Cảnh', 'Tri Canh'),
  w('Zhiyuan|Zhi Yuan|Kite', 'Chỉ Diên'),
  w('Zuo Xi|Tả Hi', 'Tả Tất'),
  w('Xia Jin', 'Hạ Tấn'),
  w('Gao Shan|Gaoshan', 'Cao Sơn'),
  w('Zhu Qiansi', 'Chu Thiên Ti'), w('Qiansi', 'Thiên Ti'),
  w('Tiangong', 'Thiên Công'),
  w('Twenty', 'Hai Mươi'), w('Nineteen', 'Thập Cửu'),
  w('Art Mercury|Alt Mercury', 'Alt Thủy Ngân'),
  w('Arlan Mercury', 'Arlan Thủy Ngân'),
  w('Mercury', 'Thủy Ngân'),
  w('Qiu Xinliu', 'Thu Tâm Lưu'), w('Qiu', 'Thu'),
  w('Sheng Lankui', 'Thánh Lan Quỳ'), w('Sheng Lanlai', 'Thánh Lan Lai'), w('Shenglan', 'Thánh Lan'), w('Lankui', 'Lan Quỳ'), w('Lanlai', 'Lan Lai'),
  w('Solons', 'Solens'),
  w('Xiaoyun', 'Tiểu Vân'), w('Shuangmu', 'Song Mộc'), w('Zhu Rong', 'Chúc Dung'), w('Wang Jiu', 'Vương Thứu'), w('Bi Fang|Bifang', 'Tất Phương'),
  w('Nioh|[Vv]ị vua nhân từ', 'Nhân Vương'),
  w('[Cc]hú (?:Carrot|Luobo|Cà [Rr]ốt|cà rốt)', 'chú Củ Cải'), w('Carrot|Luobo|Cà rốt|Cà Rốt', 'Củ Cải'),
  w('Xingren|Almond', 'Hạnh Nhân'),
  w('Bone Spur', 'Cốt Thứ'),
  w('[Cc]hú (?:Tie|Ti)', 'chú Thiết'),
  w('Lao Yao', 'Lão Diêu'),
  w('April', 'Tháng Tư'),
  // "May" là ID diễn đàn; bỏ qua "May mắn / May thay / May mà", "May là" đầu câu
  r(/(?<![\p{L}\p{N}])May(?![\p{L}\p{N}])(?!\s+(?:[Mm]ắn|thay|mà|quá|sao|ra|Day))(?!(?<=(?:[.!?…]\s+|<p>)May)\s+(?:là|có|thật))/gu, 'Tháng Năm'),
  w('Fern', 'Dương Xỉ'),
  w('ZhengThành', 'Trịnh Thành'),
  w("Jiang'an Tang|Jiang'anTang|Jiangan Tang|Jiangantang|Jiang'antang", 'Giang Ngạn Đường'),
  w('Jingxu', 'Tịnh Khư'), w('Kirishima', 'Vụ Đảo'), w('Dahuang|Great Wasteland', 'Đại Hoang'), w('Jiushui', 'Cửu Thủy'),
  w('Du Lengding|Demerol', 'Dolantin'), w('Lengding', 'Dolantin'),
  w('Encoffiant', 'Nhập Liệm Sư'),
  w('Thẩm Băng Miêu', 'Thẩm Băng Miểu'), w('Chu Dung', 'Chúc Dung'),
  // tên bổ sung, đã đối chiếu bản gốc czbooks
  w('Yin Lan', 'Doãn Lam'), w('(?:Ah|A) Yin', 'A Ngân'),
  w('Fang Qing', 'Phương Thanh'), w('Zao', 'Tảo'), w('Yue Zhenqiao', 'Nhạc Chấn Kiều'),
  r(/(?:[Tt]ập đoàn|[Nn]hóm) Shenli(?: Group)?(?![\p{L}])/gu, 'Tập đoàn Thần Lực'), w('Shenli Group|Shenli', 'Thần Lực'),
  w('Zheng Cheng', 'Trịnh Thành'), w('Baisha', 'Bạch Sa'), w('Rengu', 'Nhân Cốc'),
  w('Haimu ?[Zz]un|Haimuzun', 'Hải Mục Tôn'), w('Guya Zun|Gu Yazun|Ancient Yazun|Cổ Yazun|Yazun [Cc]ổ(?: đại)?|Yazun', 'Cổ Nha Tôn'),
  w('Jian Cunyi', 'Giản Tồn Nhất'), w('Xiao Jian', 'Tiểu Giản'), w('Cunyi', 'Tồn Nhất'),
  w('Yun Zhen|Vân Chân', 'Uẩn Chân'), w('Jushi Yun', 'cư sĩ Uẩn'),
  w('Wang Yuyang', 'Vương Dư Dương'), w('Yuyang', 'Dư Dương'), w('Pan Yuqiang', 'Phan Dư Tường'), w('Yuqiang', 'Dư Tường'),
  w('Zhu Lugu', 'Chúc Lỗ Cổ'), w('Lugu', 'Lỗ Cổ'), w('Wu Zhu', 'Vu Chúc'),
  w('Lilai', 'Lợi Lai'), w('Feidao', 'Phi Đao'), w('Sanqiu', 'Tam Khâu'), w('Chenjiabao', 'Trần Gia Bảo'),
  w('Shang Gen', 'Thương Cấn'), w('Feng Tong', 'Phong Đồng'), w('Lu Xiao', 'Lục Hiểu'), w('Jiang Lin', 'Khương Lâm'),
  w('Xiao Yun', 'Tiểu Vân'), w('Xiao Yuan', 'Tiểu Uyển'),
  w('(?:Ah|A) Yu', 'A Ngư'), w('[Cc]hị Yu(?! (?:Qi|Qiang|Province))', 'chị Ngư'), w('(?:Ah|A) Nian', 'A Niệm'), w('Ah Qing', 'A Thanh'),
  w('(?:Old|Lão) Zheng', 'Lão Trịnh'), w('(?:Old|Lão|Lao) Yao', 'Lão Diêu'),
  w('Ye Vale|Night Vale', 'Dạ Cốc'), w('Quicksilver', 'Thủy Ngân'),
  w('Loquat Candy|Kẹo Loquat|Loquat Tang|Loquat Sugar', 'Kẹo Tỳ Bà'),
  w('Siren', 'Hải Yêu'),
  w('Xiaoyuan', 'Tiểu Uyển'), w('Thượng Căn', 'Thương Cấn'),
  w('(?:Đội )?Tuần [Đđ]êm(?= (?:Hải Âu|ở|,)|[.,"”’])|Đội Tuần Đêm', 'Người Gác Đêm'),
  r(/(["“‘'])Tuần [Đđ]êm(["”’'])/gu, '$1Người Gác Đêm$2'),
];

// ---------- 5. Thuật ngữ / tổ chức ----------
const TERMS = [
  w('First Order', 'Nhất Giai'), w('Second Order', 'Nhị Giai'), w('Third Order', 'Tam Giai'), w('Fourth Order', 'Tứ Giai'),
  w('Order', 'Trật Tự'), w('Trật tự(?=["”\'’])', 'Trật Tự'),
  r(/(["“‘'])(?:Lệnh|Thứ tự|Trật tự)(["”’'])/gu, '$1Trật Tự$2'),
  w('Night Watch|Người [Gg]ác [Đđ]êm|người gác đêm', 'Người Gác Đêm'),
  w('Predators|Predator|Kẻ [Ss]ăn [Mm]ồi', 'Kẻ Cướp Đoạt'),
  r(/(["“‘'])kẻ săn mồi(["”’'])/gu, '$1Kẻ Cướp Đoạt$2'),
  r(/(?:Hiệp hội|Hội) [Tt]âm [Ll]ý(?: [Hh]ọc)?(?![\p{L}])/gu, 'Hội Tâm Lý Học'),
  w('Freedom Alliance|Liên minh [Tt]ự do', 'Liên Minh Tự Do'),
  r(/(?:Hiệp hội|Hội) [Tt]ương [Tt]rợ(?: [Nn]gười [Cc]hơi)?/gu, 'Hội Tương Trợ Người Chơi'),
  w('Tycoon', 'Ông Trùm'),
  w('Người được Chúa chọn', 'Người Được Thần Chọn'),
  w('[Nn]gục [Nn]gục|[Nn]gục [Tt]ối|[Dd]ungeons?|[Ii]nstance', null),
  w('[Kk]hông gian chống đỡ', 'không gian đạo cụ'),
  w('[Pp]rops?', 'đạo cụ'),
];

// ---------- 6. Thán từ tiếng Anh ----------
const INTERJ = [
  w('Ahem', 'E hèm'), w('ahem', 'e hèm'),
  w('Huh', 'Hả'), w('huh', 'hả'),
  w('Pfft', 'Phụt'), w('pfft', 'phụt'),
  w('Phew', 'Phù'), w('phew', 'phù'),
  w('Hmm+', 'Ừm'), w('hmm+', 'ừm'),
  w('Gah', 'Ặc'), w('gah', 'ặc'),
  w('(?:Ha){3,}h?', 'Ha ha ha'), w('Ahaha(?:ha)*h?', 'A ha ha ha'), w('Haha', 'Ha ha'), w('haha(?:ha)*h?', 'ha ha'),
  w('Hehehe+', 'Hì hì hì'), w('Hehe', 'Hì hì'), w('hehe(?:he)*', 'hì hì'),
  w('Gaga+', 'Cạc cạc'),
];

// học trưởng → tiền bối: các chương mà người được gọi không phải đàn anh/đàn chị cùng trường
const SENIOR_CH = new Set([212, 218, 238, 240, 526, 671, 672, 673, 674, 678, 688, 698, 715, 1095, 1100, 1103, 1112, 1121, 1164, 1189, 1206, 1411, 1437, 1439, 1475, 1532, 1533, 1534, 1535, 1536, 1537]);
// "Kẻ Lừa Gạt" nghĩa thường (không phải tên nghề)
const SCAMMER_CH = new Set([108, 114, 792, 828, 882, 1041, 1499]);

const capLike = (src, word) => (src[0] === src[0].toUpperCase() ? word[0].toUpperCase() + word.slice(1) : word);

function apply(t, rules) {
  for (const [re, to] of rules) {
    t = to === null ? t.replace(re, (m) => capLike(m, 'phó bản')) : t.replace(re, to);
  }
  return t;
}

// Các chương "bản sao" mang nghĩa phân thân / bản chép thật -> giữ nguyên chữ (ngoặc [bản sao] vẫn đổi)
const LITERAL_COPY_CH = new Set([86, 157, 487, 760, 789, 876, 919, 966, 1291, 1292, 1346, 1364, 1401, 1402, 1403, 1498, 1520, 1529, 1550, 1552, 1553, 1556, 1561, 1564, 1575]);
const COPY = [w('[Bb]ản sao(?! (?:lưu|chép))', null)];

// Chữ Hán còn sót trong bản dịch
const CJK = [['掠夺者', 'Kẻ Cướp Đoạt'], ['心理学会', 'Hội Tâm Lý Học'], ['自由联盟', 'Liên Minh Tự Do'], ['永恒牢笼', 'Nhà Lao Vĩnh Hằng'], ['猰貐', 'Át Dũ'], ['猰粐', 'Át Dũ'], ['茰貐', 'Át Dũ'], ['猰猰', 'Át Át'], ['猰', 'Át'],
  ['哢哓', 'lạch cạch'], ['哢达', 'lạch cạch'], ['哢拉', 'lạch cạch'], ['哢哢哢哢', 'cạch cạch cạch cạch'], ['哢哢', 'cạch cạch'], ['哢', 'cạch'], ['啪嗒', 'lạch cạch'],
  ['副本', 'phó bản'], ['秩序', 'trật tự'], ['命运', 'vận mệnh'], ['英雄', 'anh hùng'], ['所以', 'cho nên'], ['毕竟', 'dù sao'], ['然后', 'sau đó'], ['但是', 'nhưng'], ['不过', 'có điều'], ['比如', 'ví dụ như'], ['权柄', 'quyền năng']];
function fixCJK(t) {
  for (const [zh, vi] of CJK) {
    if (!t.includes(zh)) continue;
    t = t.split(zh).map((x, i, a) => (i < a.length - 1 && /[\p{L}\p{N},:;]$/u.test(x) ? x + ' ' : x)).reduce((acc, x, i) => (i === 0 ? x : acc + vi + (/^[\p{L}\p{N}]/u.test(x) ? ' ' : '') + x), '');
  }
  return t;
}

// Tên bị dính liền chữ phía sau, và biến thể "Dạ (Dạ) gia" của 不夜天家
const GLUED = [
  r(/(?<![\p{L}])Fu Luo(?:qian|yu|hou|xin|li|shi|yun|zhen|tao|du)(?![\p{L}])/gu, 'Phó Lạc'),
  r(/(?<![\p{L}])Forpoloco(?![\p{L}])/gu, 'Phúc Nhĩ Ba Lạc'),
  r(/(?<![\p{L}])Li Huafang(?![\p{L}])/gu, 'Lý Hoa'), r(/(?<![\p{L}])Li Hualiang Ye(?![\p{L}])/gu, 'Lý Hoa, Lương Dạ'),
  r(/Wuyetianhuoxing/gu, 'Bất Dạ Thiên Hỏa Hạnh'), r(/Wuyetianhuoming/gu, 'Bất Dạ Thiên Hỏa Minh'), r(/Huolecai/gu, 'Hỏa Lạc'),
  w('Hỏa Thục(?! (?:địa|đất))', 'Hỏa Thụ'),
];
const NIGHT_HOUSE = [
  r(/([Gg]ia chủ|[Tt]ộc trưởng|[Đđ]ứng đầu) (?:(?:Hắc|Vĩnh|Vô) )?(?:Dạ )?Dạ [Gg]ia(?: tộc| gia chủ)?(?![\p{L}])/gu, '$1 Bất Dạ Thiên'),
  r(/(?<![\p{L}])(?:(?:Hắc|Vĩnh|Vô) )?(?:Dạ )?Dạ [Gg]ia (?:gia )?chủ(?![\p{L}])/gu, 'gia chủ Bất Dạ Thiên'),
  r(/(?<![\p{L}])Dạ Gia Thiên Gia(?![\p{L}])/gu, 'gia tộc Bất Dạ Thiên'),
  r(/(?<![\p{L}])(?:(?:Hắc|Vô) )?Dạ Dạ [Gg]ia(?: tộc)?(?![\p{L}])|(?<![\p{L}])(?:Hắc|Vô) Dạ [Gg]ia(?: tộc)?(?![\p{L}])/gu, 'gia tộc Bất Dạ Thiên'),
];

function fixText(text, ch, chapterAll = text) {
  if (!text) return text;
  let t = text.normalize('NFC');
  t = apply(t, ITEMS);
  t = apply(t, PROSE);
  t = fixFamily(t, chapterAll);
  t = apply(t, NAMES);
  t = apply(t, TERMS);
  if (!LITERAL_COPY_CH.has(ch)) t = apply(t, COPY);
  t = fixCJK(t);
  t = apply(t, GLUED);
  if ((ch >= 480 && ch <= 600) || (ch >= 1260 && ch <= 1350)) t = apply(t, NIGHT_HOUSE);
  t = apply(t, INTERJ);
  if (SENIOR_CH.has(ch)) t = t.replace(/(?<!khoa )([Hh])ọc trưởng(?! Thẩm)/gu, (m, h) => (h === 'H' ? 'Tiền bối' : 'tiền bối'));
  t = SCAMMER_CH.has(ch)
    ? t.replace(/[Kk]ẻ Lừa Gạt/gu, (m) => capLike(m, 'kẻ lừa đảo'))
    : t.replace(/Kẻ Lừa Gạt/gu, 'Lừa Gạt Sư');
  t = t.replace(/(<p>["“\[【]?)(phó bản|đạo cụ|chú Củ Cải|chú Thiết)/gu, (m, a, b) => a + b[0].toUpperCase() + b.slice(1));
  return t;
}

module.exports = { fixText };
