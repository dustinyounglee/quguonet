// node scripts/consult-report.mjs < access.log （Nginx/Apache combined 日志）
// 统计请求次数，不能用来计算独立访客或已成交询盘。使用 CDN 时需读取边缘日志。
import {createInterface} from 'node:readline';
const counts = new Map();
for await (const line of createInterface({input:process.stdin})) {
  const request = line.match(/"GET \/metrics\.txt\?([^ ]+) HTTP\/[\d.]+" (?:200|304) /);
  if (!request) continue;
  const params = new URLSearchParams(request[1]);
  const [event,page,source] = ['event','page','source'].map(key=>params.get(key) || '');
  if (!/^(view|phone|wechat_open|diagnosis|copy|mail_intent)$/.test(event) ||
      !/^\/[a-z0-9_./-]*$/i.test(page) || !/^[a-z]{1,20}$/.test(source)) continue;
  const group = [page,source,event].join('\t');
  counts.set(group, (counts.get(group) || 0)+1);
}
console.log('页面\t来源\t操作\t次数');
for (const [group,n] of [...counts].sort()) console.log(group+'\t'+n);
