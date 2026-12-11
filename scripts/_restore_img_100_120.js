// node restore100.js [apply]  — khôi phục ảnh bị mất ở ch100–120 (DB 101–121), chèn lại vào bản user đã sửa, KHÔNG đụng chữ.
process.chdir(require('path').join(__dirname, '..'));
const fs = require('fs'), path = require('path'), { Pool } = require('pg');
const cs = fs.readFileSync('scripts/_a10_backup.js', 'utf8').match(/connectionString:'([^']+)'/)[1];
const pool = new Pool({ connectionString: cs, ssl: { rejectUnauthorized: false } });
const LO = +process.env.LO || 101, HI = +process.env.HI || 121;
const APPLY = process.argv[2] === 'apply';
const strip = h => h.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const norm = s => strip(s).toLowerCase().replace(/[“”"'‘’\-–—.,!?…:;()]/g, '').replace(/\s+/g, ' ');
// các nguồn ảnh theo độ mới: backup_soi101_150/dbN.html (28/11), backup_cards/N.html (11/11), backup_vong3/story7_all.json
function sources(n) {
  const out = [];
  for (const f of [`backup_soi101_150/db${n}.html`, `backup_cards/${n}.html`, `backup_ch100_110/db${n}.html`]) if (fs.existsSync(f)) { out.push([f, fs.readFileSync(f, 'utf8')]); break; }  // chỉ lấy bản mới nhất
  return out;
}
function paras(h) { return h.split(/(?<=<\/p>)/).filter(x => x.trim()); }
(async () => {
  const allAlts = {}; for (const x of (await pool.query('select chapter_number n,content from chapters where story_id=7')).rows) for (const m of x.content.matchAll(/<img[^>]*alt="([^"]*)"/g)) (allAlts[m[1]] = allAlts[m[1]] || []).push(x.n - 1);
  const FORCE = { 'Nguyễn Văn Linh': 0, 'Long Biên': 0 };
  const rows = (await pool.query('select id,chapter_number n,content from chapters where story_id=7 and chapter_number between $1 and $2 order by 1', [LO, HI])).rows;
  const bk = path.join(process.env.TEMP || '.', 'restore100_backup', String(Date.now()));
  if (APPLY) fs.mkdirSync(bk, { recursive: true });
  for (const r of rows) {
    const cur = r.content;
    const have = new Set([...cur.matchAll(/<img[^>]*alt="([^"]*)"/g)].map(m => m[1]));
    const haveSrc = new Set([...cur.matchAll(/<img[^>]*src="([^"]+)"/g)].map(m => m[1].split('/').pop()));
    const want = new Map(); // alt -> {img paragraph, before text, source}
    for (const [f, t] of sources(r.n)) {
      const ps = paras(t);
      ps.forEach((p, i) => {
        const im = p.match(/<img[^>]*>/); if (!im) return;
        const alt = (im[0].match(/alt="([^"]*)"/) || [, ''])[1], src = (im[0].match(/src="([^"]+)"/) || [, ''])[1];
        if (!alt || want.has(alt)) return;
        want.set(alt, { p, alt, src, prev: ps.slice(Math.max(0, i - 3), i).filter(x => !/<img/.test(x)), file: f });
      });
    }
    const miss = [...want.values()].filter(w => !have.has(w.alt) && !haveSrc.has(w.src.split('/').pop()));
    console.log(`ch${r.n - 1} (DB ${r.n}): hiện ${have.size} ảnh [${[...have].join(', ')}]; thiếu ${miss.length}: ${miss.map(m => m.alt).join(', ')}`);
    if (!miss.length) continue;
    let ps = paras(cur), changed = false;
    for (const m of miss) {
      // tìm đoạn hiện tại giống nhất với đoạn đứng trước ảnh trong bản cũ (văn đã được viết lại nên so theo từ)
      const words = x => new Set(norm(x).split(' ').filter(w => w.length > 2));
      let at = -1, best = 0;
      m.prev.forEach(pp => { const A = words(pp); if (A.size < 4) return;
        ps.forEach((q, i) => { if (/<img/.test(q)) return; const B = words(q); let c = 0; A.forEach(w => B.has(w) && c++); const sc = c / Math.min(A.size, B.size) * Math.min(1, c / 6); if (sc > best) { best = sc; at = i; } }); });
      const keep = best, keepAt = at;
      if (best < 0.5) { // dự phòng: đoạn đầu tiên nhắc tên nhân vật
        const nm = norm(m.alt.split(/[–(]/)[0]); const j = ps.findIndex(q => !/<img/.test(q) && norm(q).includes(nm));
        if (j >= 0) { at = j; best = -1; } else if (keep >= 0.3) { at = keepAt; best = keep; } else { at = -1; best = keep; } }
      if (m.alt in FORCE) { at = FORCE[m.alt]; best = 9; }
      m.sc = best;
      if (allAlts[m.alt]) console.log(`   ?? ${m.alt} đã có ở ch${allAlts[m.alt].join(',')}`);
      if (at < 0) { console.log(`   !! ${m.alt}: không tìm được đoạn neo trong bản hiện tại (neo: "${strip(m.prev[m.prev.length - 1] || '').slice(0, 60)}")`); continue; }
      console.log(`   + ${m.alt} [điểm ${m.sc.toFixed ? m.sc.toFixed(2) : m.sc}]: chèn sau đoạn ${at + 1}/${ps.length}: "${strip(ps[at]).slice(0, 70)}"  (nguồn ${m.file})`);
      ps.splice(at + 1, 0, m.p); changed = true;
    }
    if (APPLY && changed) {
      fs.writeFileSync(path.join(bk, `db${r.n}.html`), cur);
      await pool.query('update chapters set content=$1 where id=$2', [ps.join(''), r.id]);
      const back = (await pool.query('select content from chapters where id=$1', [r.id])).rows[0].content;
      console.log('   đã ghi', back === ps.join('') ? 'khớp' : 'LỆCH');
    }
  }
  if (APPLY) console.log('sao lưu bản trước khi chèn:', bk);
  await pool.end();
})();
