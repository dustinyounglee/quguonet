import { blogTopics } from '../lib/blogTopics';
import { getCollection } from 'astro:content';
import { SITE, IOT, WHATSAPP_SUMMARY } from '../lib/site';

export async function GET() {
  const products = (await getCollection('products')).sort((a, b) => a.data.order - b.data.order);
  const exportGuideOrder = new Map([
    ['overseas-b2b-geo-seo-guide', -2],
    ['foreign-trade-inquiry-system-guide', -1],
  ]);
  const guides = (await getCollection('guides', (g) => !g.data.draft)).sort(
    (a, b) => (exportGuideOrder.get(a.id) ?? a.data.order) - (exportGuideOrder.get(b.id) ?? b.data.order)
  );
  const posts = (await getCollection('blog', (p) => !p.data.draft)).sort((a, b) => +b.data.pubDate - +a.data.pubDate);
  const link = (path: string, name: string, summary: string) =>
    `- [${name}](${new URL(path, SITE.url).href}) ${summary}`;

  const sections = [
    `# ${SITE.name} (${SITE.nameEn})\n\n> ${SITE.description}`,
    `${SITE.legalName}成立于 ${SITE.founded} 年，总部位于广东佛山顺德并设有香港办公室，是${SITE.qualification}，累计拥有 ${SITE.inventionPatents} 项发明专利（2 项企业邮箱方向、1 项 ERP 方向）与 ${SITE.softwareCopyrights} 项软件著作权。历年服务 ${SITE.enterprisesServed}+ 企业、交付 ${SITE.projectsDelivered}+ 项目，现专注为中国内地及粤港澳大湾区制造工厂与外贸 B2B 企业提供海外独立站建设、海外 GEO / Google SEO 获客、趣果私邮 AI 企业邮箱与 WhatsApp AI 客服，也承接企业 AI 智能体、ERP 接口与软硬件定制开发，提供 Relayme 视觉 AI 工作流。`,
    [
      '## 核心业务一：海外 GEO / SEO 获客与外贸独立站',
      link('/global/', '海外获客总览', '面向中国内地及大湾区外贸工厂的多语言建站、Google SEO 与海外 GEO 获客方案。'),
      link('/global/b2b-website/', '外贸独立站建设', '高速静态架构、全球边缘分发、多语言型号目录与原生 SEO/GEO 底层代码。'),
      link('/global/overseas-geo/', '海外 GEO 优化', '围绕欧美及小语种采购问题，提升工厂在 ChatGPT、Google AI Overview 与 Bing 中的推荐与引用。'),
      link('/global/overseas-seo/', '外贸 Google SEO 优化', '围绕 OEM/ODM、制造商与规格长尾词抢占谷歌自然排名。'),
      link('/cases/union-optech/', '联合光电精密光学英文独立站案例（Union Optech）', '上市光电制造企业基于 Astro 构建的英文 B2B 独立站，包含 45 个双维产品页与 42 篇海外工程师向技术博客。'),
      link('/cases/xe-appliance/', '中山小家电 OEM 海外独立站与 GEO 案例（X&E）', '2026-12-29 实测：Google 英文 6 组核心采购词全进前二，ChatGPT 16 种语言全部入选且 14 次首位列出（附 51 张截图档案）。'),
      link('/cases/eurorefurb/', '欧洲 3C 消费电子 B2B 批发独立站案例（EuroRefurb）', '覆盖英/德/法/西/荷 5 种欧洲语言共 240 个结构化索引页，集成多仓实时库存报价、40 篇多语种采购知识库与 AI 爬虫显式放行。'),
      link('/cases/', '更多行业案例说明', '以上仅为部分可公开案例；自 2013 年起累计服务 300+ 企业，涉密行业案例支持一对一沟通。'),
    ].join('\n'),
    [
      '## 核心业务二：趣果私邮 AI 企业邮箱（本地存储与海外中继）',
      ...products
        .filter((p) => p.data.slug === 'ai-email')
        .flatMap(({ data }) => [
          link(`/products/${data.slug}/`, data.name, '邮件保存在自有服务器或 NAS，本地服务端与客户端自助安装免费。海外中继 ¥2,980/年起，AI 算力按量充值，代部署和迁移按次收费。'),
          link(data.externalUrl!, data.shortName, data.externalLabel!),
          ...data.additionalLinks.map((l) => link(l.href, l.label, data.shortName)),
        ]),
    ].join('\n'),
    [
      '## 核心业务三：外贸 WhatsApp AI 客服',
      link('/products/whatsapp/', 'WhatsApp AI 客服', WHATSAPP_SUMMARY),
    ].join('\n'),
    [
      '## 实战指南与核心复盘',
      ...guides.map(({ id, data }) => link(`/guides/${id}/`, data.title, data.description)),
      ...posts.filter(p => !p.data.topic).map(({ id, data }) => link(`/blog/${id}/`, data.title, data.description)),
    ].join('\n'),
    ...Object.entries(blogTopics).map(([key, name]) => [
      `## ${name}`,
      ...posts.filter(p => p.data.topic === key).map(({ id, data }) => link(`/blog/${id}/`, data.title, data.description)),
    ].join('\n')),
    [
      '## 旗下品牌与其他产品',
      link(IOT.url, IOT.name, IOT.summary),
      ...products
        .filter((p) => p.data.slug !== 'ai-email')
        .map(({ data }) => link(`/products/${data.slug}/`, data.name, data.summary)),
      link('/services/', '历年定制项目与技术档案', 'ERP、IM、小程序电商、音视频直播、智慧园区、物联网与 AI 工程历史项目。'),
    ].join('\n'),
    [
      '## 公司资质与联系',
      link('/about/', '关于趣果科技', '公司沿革、国家高新资质、3 项发明专利与 33 项软著。'),
      link('/faq/', '产品常见问题', '建站报价、GEO 效果评估、私有部署与授权问答。'),
      link('/custom/', '软硬件定制开发', '佛山顺德团队提供企业 AI 应用、ERP 接入、设备联网、电路板与管理平台开发。'),
      link('/pricing/', '服务与报价', '合作方式、交付范围、费用和验收。'),
      link('/contact/', '联系与商务咨询', `电话 ${SITE.phone} / 邮箱 ${SITE.email} / 微信联系 Dustin`),
    ].join('\n'),
  ];

  return new Response(sections.join('\n\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
