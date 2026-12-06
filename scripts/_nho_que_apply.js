// node scripts/_nho_que_apply.js [apply]
// Kiểm khớp các đoạn nhớ quê trên nội dung DB hiện tại; thêm "apply" để ghi lên DB và đọc lại.
const fs = require('fs'), path = require('path'), { Pool } = require('pg');
const edits = require('./_nho_que_edits.js');
const root = path.join(__dirname, '..');
const cs = fs.readFileSync(path.join(__dirname, '_a10_backup.js'), 'utf8').match(/connectionString:'([^']+)'/)[1];
const pool = new Pool({ connectionString: cs, ssl: { rejectUnauthorized: false } });
const bk = path.join(root, 'backup_nho_que');
(async () => {
  fs.mkdirSync(bk, { recursive: true });
  const html = {}, orig = {}; let bad = 0; const md = ['# Thêm đoạn nhớ quê (story 7)', '', 'Mỗi mục: chương, chỗ cài, đoạn thêm.', ''];
  for (const [ch, needle, mode, text, note] of edits) {
    if (html[ch] === undefined) {
      html[ch] = orig[ch] = (await pool.query('select content from chapters where story_id=7 and chapter_number=$1', [ch + 1])).rows[0].content;
      const f = path.join(bk, `db${ch + 1}.html`);
      if (!fs.existsSync(f)) fs.writeFileSync(f, html[ch]);
    }
    const h = html[ch]; const c = h.split(needle).length - 1;
    if (c !== 1) { bad++; console.log(`!! ch${ch} mốc khớp ${c}: ${needle}`); continue; }
    const i = h.indexOf(needle);
    if (mode === 'sau_doan') {
      const e = h.indexOf('</p>', i) + 4;
      html[ch] = h.slice(0, e) + `<p>${text}</p>` + h.slice(e);
    } else {
      const e = i + needle.length;
      html[ch] = h.slice(0, e) + text + h.slice(e);
    }
    md.push(`### ch${ch} — ${note}`, `- Cài sau: "${needle}"`, `- Thêm: ${text.trim()}`, '');
  }
  fs.writeFileSync(path.join(root, 'NHO_QUE_THEM.md'), md.join('\n'));
  console.log('mục', edits.length, 'lỗi', bad);
  if (process.argv[2] === 'apply' && !bad) for (const ch in html) {
    await pool.query('update chapters set content=$1 where story_id=7 and chapter_number=$2', [html[ch], +ch + 1]);
    const back = (await pool.query('select content from chapters where story_id=7 and chapter_number=$1', [+ch + 1])).rows[0].content;
    console.log('ch' + ch, back === html[ch] ? 'ok' : 'LỆCH');
  }
  await pool.end();
})().catch(e => { console.error(e); process.exit(1); });
