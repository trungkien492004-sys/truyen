// node scripts/_up_dttk.js <từ> <đến> [apply|verify]
// Đăng chương story 7 từ "Downloads/Chuong N *.md" (mỗi số đúng 1 file). DB chapter_number = số chương + 1.
// Chỉ thêm chương chưa có, không ghi đè.
const fs = require('fs'), path = require('path'), { Pool } = require('pg');
const cs = fs.readFileSync(path.join(__dirname, '_a10_backup.js'), 'utf8').match(/connectionString:'([^']+)'/)[1];
const pool = new Pool({ connectionString: cs, ssl: { rejectUnauthorized: false } });
const DL = path.join(require('os').homedir(), 'Downloads');
const [from, to] = process.argv.slice(2, 4).map(Number);
// File gốc chỉ ghi "# Chương N", tên đặt thêm lúc đăng.
const TITLES = { 354: 'Làng An Lành', 355: 'Nội Gián Mười Năm', 356: 'Truy Đuổi Trong Rừng Già', 357: 'Máu Trên Tuyết', 358: 'Bát Thần Úp Xuống' };
// ch361, ch362 có 2 bản: dùng bản không có "(1)" (khớp cách tả Sol Ybent ở ch363 trở đi).
const SKIP = /^Chuong 36[12] .*\(1\)\.md$/;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');

(async () => {
  const files = fs.readdirSync(DL), out = [];
  for (let ch = from; ch <= to; ch++) {
    const f = files.filter(n => n.startsWith(`Chuong ${ch} `) && n.endsWith('.md') && !SKIP.test(n));
    if (f.length !== 1) throw new Error(`ch${ch}: có ${f.length} file`);
    const md = fs.readFileSync(path.join(DL, f[0]), 'utf8').replace(/^﻿/, '').replace(/\r/g, '');
    const paras0 = md.split(/\n\s*\n/).map(s => s.trim().replace(/\n+/g, ' ')).filter(Boolean).map(p => p.replace(/^-\s+/, '- '));
    const paras = TITLES[ch] && paras0[0] === `# Chương ${ch}` ? [`# Chương ${ch}: ${TITLES[ch]}`, ...paras0.slice(1)] : paras0;
    const m = paras[0].match(/^#\s*(Chương\s+(\d+)\s*:\s*.+)$/);
    if (!m || +m[2] !== ch) throw new Error('tiêu đề lạ ở ' + f[0] + ': ' + paras[0]);
    const body = paras.slice(1);
    while (body[body.length - 1] === '---') body.pop();
    const content = body.map(p => p === '---' ? '<p>* * *</p>' : `<p>${inline(p)}</p>`).join('');
    const left = content.replace(/<p>\* \* \*<\/p>/g, '').match(/.{0,40}(\*|<p>#|---).{0,40}/);
    if (left) throw new Error(`ch${ch}: còn ký hiệu markdown: ${left[0]}`);
    out.push({ ch, title: m[1].trim(), content });
  }
  const have = (await pool.query('select chapter_number n from chapters where story_id=7 and chapter_number between $1 and $2', [from + 1, to + 1])).rows;
  if (process.argv[4] !== 'verify' && have.length) throw new Error('DB đã có chapter_number: ' + have.map(r => r.n));
  console.log(`${out.length} chương, ${out[0].title} → ${out[out.length - 1].title}`);
  if (process.argv[4] === 'apply') {
    const c = await pool.connect();
    try {
      await c.query('begin');
      for (const o of out) await c.query('insert into chapters (story_id, chapter_number, title, content, created_at, views) values (7,$1,$2,$3,now(),0)', [o.ch + 1, o.title, o.content]);
      await c.query('update stories set last_update_at=now() where id=7');
      await c.query('commit');
    } catch (e) { await c.query('rollback'); throw e; } finally { c.release(); }
    const back = (await pool.query('select chapter_number n, content from chapters where story_id=7 and chapter_number between $1 and $2', [from + 1, to + 1])).rows;
    const ok = out.filter(o => back.some(r => Number(r.n) === o.ch + 1 && r.content === o.content)).length;
    console.log(`đã ghi, đọc lại khớp ${ok}/${out.length}`);
  }
  if (process.argv[4] === 'verify') {
    const back = (await pool.query('select chapter_number n, content from chapters where story_id=7 and chapter_number between $1 and $2', [from + 1, to + 1])).rows;
    console.log('khớp', out.filter(o => back.some(r => Number(r.n) === o.ch + 1 && r.content === o.content)).length + '/' + out.length);
  }
  await pool.end();
})().catch(e => { console.error(e.message); process.exit(1); });
