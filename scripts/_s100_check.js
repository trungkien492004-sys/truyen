// node scripts/_s100_check.js        -> kiểm tra từng chuỗi cũ khớp đúng 1 lần, ghi out_s100/*.html + SUA_51_100_DUYET.md
// node scripts/_s100_check.js apply  -> đẩy nội dung + tiêu đề lên DB
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const edits = require('./_s100_edits.js');
const bk = path.join(root, 'backup_soi51_100'), out = path.join(root, 'out_s100'), prev = path.join(root, 'out_s50');
fs.mkdirSync(out, { recursive: true });
const html = {}, titles = {}; let bad = 0;
const strip = s => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const md = ['# Bản sửa ch51–100 chờ duyệt', '', 'Mỗi mục: chương — ghi chú, rồi chữ cũ / chữ mới. Chưa đẩy lên DB.', ''];
for (const [ch, from, to, note] of edits) {
  const isTitle = ch === 'T80';
  const n = isTitle ? 80 : ch, db = n + 1;
  const map = isTitle ? titles : html;
  if (map[n] === undefined) map[n] = fs.readFileSync(n <= 50 && !isTitle ? path.join(prev, `ch${n}.html`) : path.join(bk, `db${db}${isTitle ? '.title.txt' : '.html'}`), 'utf8');
  const cnt = map[n].split(from).length - 1;
  if (cnt !== 1) { bad++; console.log(`!! ch${n} khớp ${cnt} lần: ${from.slice(0, 70)}`); continue; }
  map[n] = map[n].replace(from, () => to);
  md.push(`### ch${n}${isTitle ? ' (tiêu đề)' : ''} — ${note}`, `- Cũ: ${strip(from) || '(trống)'}`, `- Mới: ${strip(to) || '(xóa)'}`, '');
}
console.log('mục:', edits.length, 'lỗi khớp:', bad);
fs.writeFileSync(path.join(root, 'SUA_51_100_DUYET.md'), md.join('\n'));
for (const n in html) fs.writeFileSync(path.join(out, `ch${n}.html`), html[n]);
if (process.argv[2] === 'apply') {
  if (bad) { console.log('còn lỗi khớp, không đẩy'); process.exit(1); }
  const { Pool } = require('pg');
  const src = fs.readFileSync(path.join(__dirname, '_a10_backup.js'), 'utf8').match(/connectionString:'([^']+)'/)[1];
  const pool = new Pool({ connectionString: src, ssl: { rejectUnauthorized: false } });
  (async () => {
    for (const n in html) {
      const r = await pool.query('update chapters set content=$1 where story_id=7 and chapter_number=$2', [html[n], +n + 1]);
      console.log('ch' + n, r.rowCount);
    }
    for (const n in titles) {
      const r = await pool.query('update chapters set title=$1 where story_id=7 and chapter_number=$2', [titles[n], +n + 1]);
      console.log('title ch' + n, r.rowCount, titles[n]);
    }
    await pool.end();
  })().catch(e => { console.error(e); process.exit(1); });
}
