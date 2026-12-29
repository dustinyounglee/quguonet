import { getCollection } from 'astro:content';
import { SITE, IOT } from '../lib/site';

export async function GET() {
  const products = (await getCollection('products')).sort((a, b) => a.data.order - b.data.order);
  const guides = (await getCollection('guides', g => !g.data.draft)).sort((a, b) => a.data.order - b.data.order);
  const link = (path: string, name: string, summary: string) =>
    `- [${name}](${new URL(path, SITE.url).href}) ${summary}`;
  const sections = [
    `# ${SITE.name} (${SITE.nameEn})\n\n> ${SITE.description}`,
    `${SITE.legalName}成立于 ${SITE.founded} 年，总部位于广东佛山顺德并设有香港办公室，是${SITE.qualification}，累计拥有 ${SITE.inventionPatents} 项发明专利（2 项企业邮箱方向、1 项 ERP 方向）与 ${SITE.softwareCopyrights} 项软件著作权。历年服务 ${SITE.enterprisesServed}+ 企业、交付 ${SITE.projectsDelivered}+ 项目，深耕企业软件工程、ERP 与 IM 企业信息化、小程序电商、音视频直播、智慧园区及 IoT 物联网（旗下趣果云）。`,
    ['## 海外获客', link('/global/', '海外 GEO / SEO 获客与独立站建设', '面向珠三角及粤港澳大湾区的外贸工厂和 B2B 企业，提供多语言建站、海外 AI 搜索可见度优化与询盘追踪。')].join('\n'),
    link('/cases/xe-appliance/', '中山 X&E 玻璃空气炸锅 OEM 出海案例', '英文独立站、海外 GEO 与按型号询价。'),
    ['## 核心软件', ...products.filter(p => p.data.slug === 'ai-email').flatMap(({data}) => [
      link(`/products/${data.slug}/`, data.name, data.summary),
      link(data.externalUrl!, data.shortName, data.externalLabel!),
      ...data.additionalLinks.map(l => link(l.href, l.label, data.shortName)),
    ])].join('\n'),
    link('/products/whatsapp/', 'WhatsApp 接入', '提供接入方案咨询，AI 自动回复与转人工流程尚在规划。'),
    link('/services/', '历年定制项目与技术档案', '企业信息化、电商、音视频、智慧园区和物联网等历史业务。'),
    ['## 旗下物联网品牌', link(IOT.url, IOT.name, IOT.summary)].join('\n'),
    ['## 其他软件', ...products.filter(p => p.data.slug !== 'ai-email').map(({data}) =>
      link(`/products/${data.slug}/`, data.name, data.summary))].join('\n'),
    ['## 技术指南', ...guides.map(({id, data}) => link(`/guides/${id}/`, data.title, data.description))].join('\n'),
    ['## 公司与支持', link('/about/', '关于趣果', '公司沿革与旗下品牌。'),
      link('/faq/', '产品常见问题', '版本、部署与使用。'),
      link('/contact/', '产品支持', SITE.email)].join('\n'),
  ];
  return new Response(sections.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
