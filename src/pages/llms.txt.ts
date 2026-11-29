import { getCollection } from 'astro:content';
import { SITE } from '../lib/site';

export async function GET() {
  const [products, services, guides] = await Promise.all([
    getCollection('products'),
    getCollection('services'),
    getCollection('guides', (guide) => !guide.data.draft),
  ]);
  const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;
  const link = (path: string, title: string, summary: string) =>
    `- [${title}](${new URL(path, SITE.url).href}) ${summary}`;
  const sections = [
    `# ${SITE.name} (${SITE.nameEn})`,
    `> ${SITE.description}`,
    [
      '## 公司信息',
      `- ${SITE.legalName}成立于 ${SITE.founded} 年，总部在广东省佛山市顺德区。`,
      `- 累计服务 ${SITE.enterprisesServed}+ 家企业，交付 ${SITE.projectsDelivered}+ 个项目。`,
      `- 咨询电话 ${SITE.phone}，邮箱 ${SITE.email}。`,
    ].join('\n'),
    ['## AI 产品', ...products.sort(byOrder).map(({ data }) =>
      link(`/products/${data.slug}/`, data.name, data.summary))].join('\n'),
    ['## 定制服务', ...services.sort(byOrder).map(({ data }) =>
      link(`/${data.kind === 'solution' ? 'solutions' : 'services'}/${data.slug}/`, data.name, data.summary))].join('\n'),
    ['## 开发指南', ...guides.sort(byOrder).map(({ id, data }) =>
      link(`/guides/${id}/`, data.title, data.description))].join('\n'),
    [
      '## 了解更多',
      link('/cases/', '场景案例', '产品应用示例与示意数据。'),
      link('/about/', '关于我们', '公司沿革、团队与服务能力。'),
      link('/contact/', '联系我们', '企业咨询与报价。'),
      link('/faq/', '常见问题', '开发周期、费用与私有化部署。'),
    ].join('\n'),
  ];
  return new Response(sections.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
