// node scripts/_go_anh_trung_104_113.js [apply] — gỡ 9 ảnh trùng đã chèn lại ở ch104–113 (ảnh đã có ở chương trước). Không đụng chữ.
process.chdir(require('path').join(__dirname, '..'));
const fs = require('fs'), path = require('path'), { Pool } = require('pg');
const cs = fs.readFileSync('scripts/_a10_backup.js', 'utf8').match(/connectionString:'([^']+)'/)[1];
const pool = new Pool({ connectionString: cs, ssl: { rejectUnauthorized: false } });
const APPLY = process.argv[2] === 'apply';
const WANT = { 104: 'Nguyễn Văn Linh', 105: 'Long Biên', 106: 'Long Lừng Lẫy', 108: 'Côn Đồ', 109: 'Kiều Oanh', 110: 'Hinh Như Tâm', 111: 'Hải – Mộc Thần Giáp (mode)', 112: 'Huyết Cát', 113: 'Tiêu Minh Hoa' };
(async () => {
  const all = (await pool.query('select id,chapter_number-1 ch,content from chapters where story_id=7 order by 2')).rows;
  const bk = path.join(process.env.TEMP || '.', 'go_anh_trung_backup', String(Date.now()));
  if (APPLY) fs.mkdirSync(bk, { recursive: true });
  for (const [ch, alt] of Object.entries(WANT)) {
    const r = all.find(x => +x.ch === +ch);
    const ps = r.content.split(/(?<=<\/p>)/);
    const hit = ps.filter(p => p.includes('<img') && p.includes(`alt="${alt}"`));
    const others = all.filter(x => +x.ch !== +ch && x.content.includes(`alt="${alt}"`)).map(x => x.ch);
    console.log(`ch${ch} ${alt}: ${hit.length} ảnh ở chương này, còn ở ch${others.join(',')}; đoạn gỡ: ${hit.map(p => p.replace(/<img[^>]*>/, '[ảnh]').replace(/<(?!\/?p)[^>]+>/g, '')).join(' ')}`);
    if (!APPLY || hit.length !== 1 || !others.length) continue;
    const next = ps.filter(p => p !== hit[0]).join('');
    fs.writeFileSync(path.join(bk, `ch${ch}.html`), r.content);
    await pool.query('update chapters set content=$1 where id=$2', [next, r.id]);
    const back = (await pool.query('select content from chapters where id=$1', [r.id])).rows[0].content;
    console.log('   đã ghi', back === next ? 'khớp' : 'LỆCH');
  }
  if (APPLY) console.log('sao lưu:', bk);
  await pool.end();
})();
