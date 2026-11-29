import { getCollection } from 'astro:content';
import { SITE, IOT } from '../lib/site';

export async function GET() {
  const products = (await getCollection('products')).sort((a, b) => a.data.order - b.data.order);
  const guides = (await getCollection('guides', g => !g.data.draft)).sort((a, b) => a.data.order - b.data.order);
  const link = (path: string, name: string, summary: string) =>
    `- [${name}](${new URL(path, SITE.url).href}) ${summary}`;
  const sections = [
    `# ${SITE.name} (${SITE.nameEn})\n\n> ${SITE.description}`,
    `${SITE.legalName}成立于 ${SITE.founded} 年，总部在广东佛山顺德。`,
    ['## 核心软件', ...products.filter(p => p.data.featured).flatMap(({data}) => [
      link(`/products/${data.slug}/`, data.name, data.summary),
      link(data.externalUrl!, data.shortName, data.externalLabel!),
      ...data.additionalLinks.map(l => link(l.href, l.label, data.shortName)),
    ])].join('\n'),
    ['## 旗下物联网品牌', link(IOT.url, IOT.name, IOT.summary)].join('\n'),
    ['## 其他软件', ...products.filter(p => !p.data.featured).map(({data}) =>
      link(`/products/${data.slug}/`, data.name, data.summary))].join('\n'),
    ['## 技术指南', ...guides.map(({id, data}) => link(`/guides/${id}/`, data.title, data.description))].join('\n'),
    ['## 公司与支持', link('/about/', '关于趣果', '公司沿革与旗下品牌。'),
      link('/faq/', '产品常见问题', '版本、部署与使用。'),
      link('/contact/', '产品支持', SITE.email)].join('\n'),
  ];
  return new Response(sections.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
