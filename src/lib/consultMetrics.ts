// 仅发送页面路径、来源分类与操作类型，不包含表单字段、完整来源网址或用户标识。
const channels = ['baidu','google','bing','douyin','doubao','deepseek','toutiao','yuanbao','zhihu','wechat','weixin','xiaohongshu'];
function channel() {
  const tag = new URLSearchParams(location.search).get('utm_source')?.toLowerCase();
  const host = document.referrer ? new URL(document.referrer).hostname : '';
  const known = tag && channels.includes(tag) ? tag :
    channels.find(name => host.split('.').includes(name));
  const source = known === 'weixin' ? 'wechat' : known ||
    (/MicroMessenger/i.test(navigator.userAgent) ? 'wechat' : host ? 'referral' : 'direct');
  if (navigator.doNotTrack === '1') return 'unknown';
  try {
    const previous = sessionStorage.getItem('consult-channel');
    if (!tag && previous && (!host || host === location.hostname)) return previous;
    sessionStorage.setItem('consult-channel', source);
  } catch { /* 无痕模式可禁止存储 */ }
  return source;
}
export const consultSource = channel();
export function measure(event: 'view'|'phone'|'wechat_open'|'diagnosis'|'copy'|'mail_intent') {
  const page = document.querySelector<HTMLElement>('[data-report-page]')?.dataset.reportPage;
  if (!page || navigator.doNotTrack === '1') return;
  const query = new URLSearchParams({event, page, source:consultSource});
  void fetch('/metrics.txt?' + query, {
    cache:'no-store', credentials:'omit', referrerPolicy:'no-referrer', keepalive:true,
  }).catch(() => {});
}
