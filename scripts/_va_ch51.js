// Bỏ dòng ghi chú "Đoạn sửa" và sửa lỗi gõ ở ch51 (DB chapter_number = 52).
const fs = require('fs'), path = require('path'), { Pool } = require('pg');
const cs = fs.readFileSync(path.join(__dirname, '_a10_backup.js'), 'utf8').match(/connectionString:'([^']+)'/)[1];
const pool = new Pool({ connectionString: cs, ssl: { rejectUnauthorized: false } });
const EDITS = [
  ['<p>Đoạn sửa: Kiệt chiến Loon, Song Hồn nhiễu rồi mới truyền thần lực</p>', ''],
  ['trúng chiêuột vòng gió bảy màu', 'trúng chiêu, một vòng gió bảy màu'],
];
(async () => {
  const rows = (await pool.query('select id, content from chapters where story_id=7 and chapter_number=52')).rows;
  if (rows.length !== 1) throw new Error('số dòng: ' + rows.length);
  const { id, content } = rows[0];
  let c = content;
  for (const [a, b] of EDITS) {
    if (c.split(a).length !== 2) throw new Error('không khớp đúng một chỗ: ' + a);
    c = c.replace(a, () => b);
  }
  const bk = path.join(__dirname, '..', 'backup_va_ch51');
  fs.mkdirSync(bk, { recursive: true });
  fs.writeFileSync(path.join(bk, 'ch51.html'), content, { flag: 'wx' });
  // chỉ ghi nếu nội dung chưa bị sửa từ lúc đọc
  const u = await pool.query('update chapters set content=$1 where id=$2 and content=$3', [c, id, content]);
  const back = (await pool.query('select content from chapters where id=$1', [id])).rows[0].content;
  console.log('ghi', u.rowCount, 'dòng;', back === c ? 'đọc lại khớp' : 'LỆCH', content.length, '→', back.length,
    'ảnh', (back.match(/<img/gi) || []).length);
  console.log(back.slice(0, 120));
  await pool.end();
})().catch(e => { console.error(e.message); process.exit(1); });
