// 把产品展示大图压成 WebP（等比缩放 + 重压缩），大幅降低加载体积。
// 用法：node scripts/optimize-images.mjs
import sharp from 'sharp';
import { readdir, stat, unlink } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MAX_EDGE = 1280;      // 长边上限（缩略图与灯箱展示足够，含 retina 余量）
const QUALITY = 80;         // WebP 质量
const DIRS = [
  'public/images/products/jobs123',
  'public/images/products/relayme',
  'public/images/xe',
];

const isRaster = (f) => ['.png', '.jpg', '.jpeg'].includes(extname(f).toLowerCase());
const kb = (n) => (n / 1024).toFixed(1) + ' KB';

let totalBefore = 0, totalAfter = 0;
for (const dir of DIRS) {
  const abs = join(ROOT, dir);
  let files;
  try { files = await readdir(abs); } catch { continue; }
  for (const f of files.filter(isRaster)) {
    const src = join(abs, f);
    const out = src.replace(/\.(png|jpe?g)$/i, '.webp');
    const before = (await stat(src)).size;
    await sharp(src)
      .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(out);
    const after = (await stat(out)).size;
    totalBefore += before;
    totalAfter += after;
    const pct = ((1 - after / before) * 100).toFixed(0);
    console.log(`${dir}/${f}\n  ${kb(before)} → ${kb(after)}  (-${pct}%)`);
    // 删除原始大图（已生成 webp 替代）
    await unlink(src);
  }
}
console.log(`\n合计：${kb(totalBefore)} → ${kb(totalAfter)}  (省 ${((1 - totalAfter / totalBefore) * 100).toFixed(0)}%)`);
