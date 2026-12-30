// 构建后按发布日期或更新时间导出可提交链接，每行一个；不发送网络请求。
import { readFileSync, readdirSync } from 'node:fs';
const since = process.argv[2] ?? '1970-01-01';
if (!/^\d{4}-\d{2}-\d{2}$/.test(since) || new Date(since).toISOString().slice(0, 10) !== since) {
  throw new Error('请传入起始日期 YYYY-MM-DD');
}
const urls = [];
for (const file of readdirSync('dist').filter(name => /^sitemap-\d+\.xml$/.test(name))) {
  const xml = readFileSync(`dist/${file}`, 'utf8');
  for (const [, entry] of xml.matchAll(/<url>(.*?)<\/url>/gs)) {
    const url = entry.match(/<loc>(https:\/\/quguonet\.com\/blog\/[a-z0-9-]+\/)<\/loc>/)?.[1];
    const date = entry.match(/<lastmod>(\d{4}-\d{2}-\d{2})/)?.[1];
    if (url && date && date >= since) urls.push(url);
  }
}
for (const url of urls.sort()) console.log(url);
