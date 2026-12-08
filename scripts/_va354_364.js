// node scripts/_va354_364.js [apply]
// Bỏ ghi chú tác giả ở ch354, ch358; vá chi tiết ch363, ch364 theo bản ch362 đã đăng.
const fs = require('fs'), path = require('path'), { Pool } = require('pg');
const cs = fs.readFileSync(path.join(__dirname, '_a10_backup.js'), 'utf8').match(/connectionString:'([^']+)'/)[1];
const pool = new Pool({ connectionString: cs, ssl: { rejectUnauthorized: false } });
// [tìm, thay]; tìm phải khớp đúng 1 chỗ. Regex dùng cho đoạn ghi chú dài.
const E = {
  354: [[/\( Khi tham gia Chiến Tinh[^)]*\)/g, '.']],
  358: [
    [/“Phá cho ta! “Ki Kiếm Thức Thứ Nhất – Kiếm hồn” \([^)]*\)/g, '“Phá cho ta! Ki Kiếm Thức Thứ Nhất – Kiếm Hồn!”'],
    [/<p>Dạ chủ nhân- Ki kiếm hào hứng\.<\/p>/g, '<p>“Dạ, chủ nhân!” Ki Kiếm hào hứng.</p><p>Ki Kiếm vốn là món binh khí đặc biệt cũ của Đinh Vương, vì bị phong ấn nên linh trí chỉ như một đứa trẻ, dù năm xưa từng đạt tới Đế Cấp. Thuộc dòng Binh Nhân Tộc, từ cấp Sĩ trở lên, mỗi lần tăng cấp nó lại có thêm một kỹ năng mới. Kiếm Hồn là một trong số đó: phóng ra hồn kiếm cực mạnh, không hao chút linh lực nào của chủ nhân, nhưng mỗi ngày chỉ dùng được một lần.</p>'],
    [/ \(Hồi chiêu 2 ngày, làm vũ khí kẻ địch rơi ngay lập tức\)<\/p>/g, '</p><p>Chiêu này chuyên ép binh khí địch rơi khỏi tay, dùng một lần phải đợi hai ngày mới dùng lại được.</p>'],
  ],
  363: [
    ['Kiệt ngủ đúng ba ngày, như Minh Châu đã dọa.', 'Kiệt ngủ một mạch đúng ba ngày.'],
    ['Mùi nước trà lá thơm thoang thoảng.', 'Mùi lá non thơm thoang thoảng.'],
    ['ngay dưới gốc cây Sol Ybent, nơi rễ già ôm lấy linh hồn người đã khuất.', 'ngay dưới gốc cây già, nơi những sợi rễ Sol Ybent dẫn tới nhẹ nhàng ôm lấy người đã khuất.'],
    ['“Ta sẽ nhớ cậu bé này,” hắn nói. “Đứa trẻ dám đổi mạng mình để giữ rừng.”', '“Ta sẽ nhớ người này,” hắn nói. “Người dám đổi mạng mình để giữ rừng.”'],
  ],
  364: [
    ['“Sol Ybent nói Trái Tim vẫn còn nhịp.', '“Sol Ybent đã lần theo rễ rừng. Hắn bảo Trái Tim vẫn còn nhịp.'],
    ['Nhưng hắn cũng đã nói “lần này tạm ngưng”.', 'Nhưng hắn rút đi khi vẫn còn dư sức.'],
    ['năm bóng người một con robot', 'bốn bóng người một con robot'],
    ['<p><em>(Hết arc Rừng Già)</em></p>', ''],
  ],
};
(async () => {
  const out = [];
  for (const ch in E) {
    const row = (await pool.query('select id, content from chapters where story_id=7 and chapter_number=$1', [+ch + 1])).rows[0];
    let c = row.content;
    for (const [a, b] of E[ch]) {
      const n = typeof a === 'string' ? c.split(a).length - 1 : (c.match(a) || []).length;
      if (n !== 1) throw new Error(`ch${ch}: khớp ${n} chỗ: ${a}`);
      c = c.replace(a, () => b);
    }
    out.push({ ch, id: row.id, old: row.content, content: c });
    console.log(`ch${ch}: ${E[ch].length} chỗ, ${row.content.length} → ${c.length} ký tự`);
  }
  if (process.argv[2] === 'apply') {
    const bk = path.join(__dirname, '..', 'backup_va354_364'); fs.mkdirSync(bk, { recursive: true });
    for (const o of out) fs.writeFileSync(path.join(bk, `ch${o.ch}.html`), o.old, { flag: 'wx' });
    for (const o of out) {
      await pool.query('update chapters set content=$1 where id=$2', [o.content, o.id]);
      const back = (await pool.query('select content from chapters where id=$1', [o.id])).rows[0].content;
      console.log(`ch${o.ch}`, back === o.content ? 'đã ghi, đọc lại khớp' : 'LỆCH');
    }
  }
  await pool.end();
})().catch(e => { console.error(e.message); process.exit(1); });
