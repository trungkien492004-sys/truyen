// node scripts/_up301_303.js [apply] [số chương...]  (không ghi số = cả ba)
// Đăng ch301 (bản đầy đủ, thay bản bị cắt), ch302, ch303 của story 7 từ file .md trong Downloads.
// DB chapter_number = số chương + 1.
const fs = require('fs'), path = require('path'), { Pool } = require('pg');
const cs = fs.readFileSync(path.join(__dirname, '_a10_backup.js'), 'utf8').match(/connectionString:'([^']+)'/)[1];
const pool = new Pool({ connectionString: cs, ssl: { rejectUnauthorized: false } });
const DL = 'C:\\Users\\Kien\\Downloads';
const FILES = {
  301: 'Chuong 301 Hai Con Quai Vat Cung Cap (1).md',
  302: 'Chuong 302 Van Khi Bien Va Loi Tu Biet (1).md',
  303: 'Chuong 303 Bao Nhat Va Hai Yen.md',
};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

(async () => {
  const out = [];
  const only = process.argv.slice(2).filter(a => /^\d+$/.test(a));
  for (const ch in FILES) {
    if (only.length && !only.includes(ch)) continue;
    const md = fs.readFileSync(path.join(DL, FILES[ch]), 'utf8').replace(/^\uFEFF/, '').replace(/\r/g, '');
    const paras = md.split(/\n\s*\n/).map(s => s.trim().replace(/\n+/g, ' ')).filter(Boolean);
    const m = paras[0].match(/^#\s*(Chương\s+(\d+)\s*:\s*.+)$/);
    if (!m || +m[2] !== +ch) throw new Error('tiêu đề lạ ở ' + FILES[ch] + ': ' + paras[0]);
    const body = paras.slice(1);
    out.push({ ch: +ch, title: m[1].trim(), content: body.map(p => `<p>${esc(p)}</p>`).join(''), n: body.length });
  }
  for (const o of out) {
    const old = (await pool.query('select id,title,length(content) l from chapters where story_id=7 and chapter_number=$1', [o.ch + 1])).rows[0];
    console.log(`ch${o.ch} "${o.title}": ${o.n} đoạn, ${o.content.length} ký tự` + (old ? ` | đang có: "${old.title}" ${old.l} ký tự` : ' | chưa có, sẽ thêm mới'));
  }
  if (process.argv[2] === 'apply') {
    const bk = path.join(process.env.TEMP || '.', 'up301_303_backup', String(Date.now())); fs.mkdirSync(bk, { recursive: true });
    for (const o of out) {
      const old = (await pool.query('select id,title,content from chapters where story_id=7 and chapter_number=$1', [o.ch + 1])).rows[0];
      if (old) {
        fs.writeFileSync(path.join(bk, `db${o.ch + 1}.json`), JSON.stringify(old));
        await pool.query('update chapters set title=$1, content=$2 where id=$3', [o.title, o.content, old.id]);
      } else {
        await pool.query('insert into chapters (story_id, chapter_number, title, content, created_at, views) values (7,$1,$2,$3,now(),0)', [o.ch + 1, o.title, o.content]);
      }
      const back = (await pool.query('select content from chapters where story_id=7 and chapter_number=$1', [o.ch + 1])).rows[0].content;
      console.log(`ch${o.ch}`, back === o.content ? 'đã ghi, đọc lại khớp' : 'LỆCH');
    }
    await pool.query('update stories set last_update_at=now() where id=7');
    console.log('sao lưu bản cũ ở', bk);
  }
  await pool.end();
})().catch(e => { console.error(e); process.exit(1); });
