// node scripts/_c197_apply.js [apply]
// Viết lại ch197 từ VIET_LAI_CH197.md + vá nút thắt ở ch181, ch222. Chạy trên nội dung DB hiện tại.
const fs = require('fs'), path = require('path'), { Pool } = require('pg');
const root = path.join(__dirname, '..');
const cs = fs.readFileSync(path.join(__dirname, '_a10_backup.js'), 'utf8').match(/connectionString:'([^']+)'/)[1];
const pool = new Pool({ connectionString: cs, ssl: { rejectUnauthorized: false } });

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = fs.readFileSync(path.join(root, 'VIET_LAI_CH197.md'), 'utf8').replace(/\r/g, '');
const paras = md.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean).slice(1); // bỏ dòng tiêu đề
const NEW197 = paras.map(p => `<p>${esc(p)}</p>`).join('');

const patches = [
  [181, 'biết mình không theo kịp nên tự bóp huy hiệu.',
    'biết mình không theo kịp nên tự bóp huy hiệu. Ẩn Trinh, Đình Hướng và Xuân Bắc cũng nằm trong số đó.',
    'nút thắt: ba người trên Bảng biến mất không lời giải thích'],
  [222, 'Dù sao ta cũng là ân nhân vừa cứu ngươi.” “Hừ.',
    'Dù sao ta cũng là ân nhân vừa cứu ngươi. Ở Chiến Tinh, người của ta cũng đã hứa giữ kín thân phận cho ngươi rồi còn gì.” Kiệt sững người. Hắn nhớ ra người thứ ba ở cửa sau khu y tế hôm ấy, người đứng xa nhất, không giành, không chen. “Hừ.',
    'nút thắt: "người giữ kín thân phận" ở ch198 là người của Chu Hồng'],
];

(async () => {
  const get = async ch => (await pool.query('select content from chapters where story_id=7 and chapter_number=$1', [ch + 1])).rows[0].content;
  const out = {}; let bad = 0;
  out[197] = NEW197;
  for (const [ch, from, to, note] of patches) {
    const h = out[ch] ?? await get(ch);
    const c = h.split(from).length - 1;
    if (c !== 1) { bad++; console.log(`!! ch${ch} khớp ${c}: ${note}`); continue; }
    out[ch] = h.replace(from, () => to);
    console.log(`ok ch${ch}: ${note}`);
  }
  console.log(`ch197 mới: ${paras.length} đoạn, ${NEW197.length} ký tự (cũ ${(await get(197)).length})`);
  if (process.argv[2] === 'apply' && !bad) {
    const bk = path.join(process.env.TEMP || '.', 'c197_backup');
    fs.mkdirSync(bk, { recursive: true });
    for (const ch in out) {
      fs.writeFileSync(path.join(bk, `db${+ch + 1}.html`), await get(+ch));
      await pool.query('update chapters set content=$1 where story_id=7 and chapter_number=$2', [out[ch], +ch + 1]);
      console.log('ch' + ch, (await get(+ch)) === out[ch] ? 'đã ghi, đọc lại khớp' : 'LỆCH');
    }
  }
  await pool.end();
})().catch(e => { console.error(e); process.exit(1); });
