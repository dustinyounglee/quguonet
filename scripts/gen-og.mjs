// 生成默认 OG 分享图 public/og-default.png（1200×630）
// 用 sharp 合成：绿色渐变底 + 网格 + logo 字标 + 拉丁文 slogan（规避 CJK 字体渲染问题）
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const dir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(dir, '..');

const W = 1200, H = 630;

const bg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2dc26b"/>
      <stop offset="1" stop-color="#18b27c"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <circle cx="1040" cy="120" r="260" fill="rgba(255,255,255,0.08)"/>
  <circle cx="120" cy="560" r="180" fill="rgba(255,255,255,0.06)"/>
  <text x="90" y="470" font-family="Helvetica, Arial, sans-serif" font-size="38" font-weight="700" fill="#ffffff">Overseas GEO / SEO &#183; AI Email &#183; WhatsApp</text>
  <text x="92" y="525" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="rgba(255,255,255,0.88)">Quguonet &#183; B2B Export Digitalization &#183; quguonet.com</text>
</svg>`;

const logo = await sharp(path.join(root, 'public/brand/logo-wordmark.png'))
  .resize({ width: 300 })
  .toBuffer();

await sharp(Buffer.from(bg))
  .composite([{ input: logo, top: 150, left: 90 }])
  .png()
  .toFile(path.join(root, 'public/og-default.png'));

console.log('og-default.png generated');
