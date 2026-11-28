// node scripts/_s100_score_apply.js [apply] -> sửa bảng điểm vòng 3 trên nội dung DB hiện tại
const fs = require('fs'), path = require('path'), { Pool } = require('pg');
const edits = require('./_s100_score.js');
const cs = fs.readFileSync(path.join(__dirname, '_a10_backup.js'), 'utf8').match(/connectionString:'([^']+)'/)[1];
const pool = new Pool({ connectionString: cs, ssl: { rejectUnauthorized: false } });
(async () => {
  const html = {}; let bad = 0;
  for (const [ch, from, to] of edits) {
    if (html[ch] === undefined) html[ch] = (await pool.query('select content from chapters where story_id=7 and chapter_number=$1', [ch + 1])).rows[0].content;
    const c = html[ch].split(from).length - 1;
    if (c !== 1) { bad++; console.log(`!! ch${ch} khớp ${c}: ${from.slice(0, 60)}`); continue; }
    html[ch] = html[ch].replace(from, () => to);
  }
  console.log('mục', edits.length, 'lỗi', bad);
  if (process.argv[2] === 'apply' && !bad) for (const ch in html) {
    await pool.query('update chapters set content=$1 where story_id=7 and chapter_number=$2', [html[ch], +ch + 1]);
    const back = (await pool.query('select content from chapters where story_id=7 and chapter_number=$1', [+ch + 1])).rows[0].content;
    console.log('ch' + ch, back === html[ch] ? 'ok' : 'LỆCH');
  }
  await pool.end();
})().catch(e => { console.error(e); process.exit(1); });
