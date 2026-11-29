/**
 * 全站常量 — 品牌 / 联系方式 / 导航 / 统计 / 客户
 * 单一数据源，组件与 schema 统一从此读取，避免文案漂移。
 */

export const SITE = {
  name: '趣果科技',
  nameEn: 'Quguonet',
  legalName: '佛山市趣果网络科技有限公司',
  url: 'https://quguonet.com',
  locale: 'zh-CN',
  founded: '2013',
  enterprisesServed: '300',
  projectsDelivered: '2000',
  description:
    '趣果科技提供 Relayme 图像视频工作流、Jobs123 电商出图、智能开发 Agent、小红书自动化运营与亚马逊 AI 数据分析助手，并为企业定制 AI 应用、集成大模型和搭建 RAG 知识库。',
  slogan: 'AI Agent 开发 · 企业 AI 应用 · 大模型落地',
  // 联系方式（dustin@ 为对外咨询邮箱）
  email: 'dustin@quguonet.com',
  phone: '400-865-0758',
  address: '佛山市顺德区大良街道南国东路388号美的广场写字楼1303',
  addressHK: 'FLAT/RM 1101, 11/F, TOWER 1, CHEUNG SHA WAN PLAZA, 833 CHEUNG SHA WAN ROAD, LAI CHI KOK, KL, HONG KONG',
  hours: '周一至周五 9:00–18:30',
  icp: '粤ICP备14025116号-1',
  icpUrl: 'https://beian.miit.gov.cn/',
  // sameAs：实体权威外链（百度百科 / 天眼查 / 公众号等），上线后补全以增强 GEO 实体一致性
  sameAs: [] as string[],
} as const;

/** 首屏信任数据条 */
export const STATS = [
  { value: '13', label: '年技术沉淀', suffix: '年' },
  { value: SITE.enterprisesServed, label: '服务企业', suffix: '+' },
  { value: SITE.projectsDelivered, label: '交付项目', suffix: '+' },
  { value: '全栈', label: '咨询到运维', suffix: '' },
] as const;

/** 服务过的部分企业（真实客户，体现公司沉淀；为公司沿革而非 AI 专项背书） */
export const CLIENTS: { name: string; logo: string }[] = [
  { name: '美的',           logo: '/clients/midea.png' },
  { name: '中国农业银行',   logo: '/clients/abc-bank.png' },
  { name: '顺德农商银行',   logo: '/clients/sdebank.png' },
  { name: '联合光电',       logo: '/clients/lianhe-guangdian.png' },
  { name: '伊莱特',         logo: '/clients/enaiter.jpg' },
  { name: '国星光电',       logo: '/clients/guoxing-guangdian.png' },
  { name: '德力柴油机',     logo: '/clients/deli-chaiyouji.png' },
  { name: '易骑充',         logo: '/clients/yiqichong.png' },
  { name: '顺德职业技术学院', logo: '/clients/shunde-zhiye.jpg' },
  { name: '优能石油',       logo: '/clients/youneng-shiyou.png' },
  { name: '华跃科技',       logo: '/clients/huayue-keji.png' },
  { name: '冈山精工',       logo: '/clients/gangshan-jinggong.png' },
  { name: '宸南金属',       logo: '/clients/chennan-jinshu.png' },
  { name: '鑫能制造',       logo: '/clients/xineng-zhizao.png' },
  { name: '顺德区节能协会', logo: '/clients/jieneng-xiehui.png' },
];

export type NavChild = { label: string; href: string; desc?: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

/** 产品列表（slug 需与 src/content/products/*.json 对应） */
export const PRODUCT_NAV: NavChild[] = [
  { label: 'Relayme 工作流', href: '/products/relayme/', desc: '图像/视频 AI 工作流' },
  { label: 'Jobs123 一键生图', href: '/products/jobs123/', desc: '电商一键出图' },
  { label: '智能开发 Agent', href: '/products/ai-coding-agent/', desc: '类 Codex 的编程智能体' },
  { label: '小红书自动化运营', href: '/products/xiaohongshu-automation/', desc: '选题·配图·自动发布' },
  { label: '亚马逊数据助手', href: '/products/amazon-analytics/', desc: 'MCP 驱动竞品分析' },
  { label: 'AI 企业邮箱', href: '/products/ai-email/', desc: '规划中的外贸邮箱助手' },
];

/** 主导航 */
export const NAV: NavItem[] = [
  {
    label: '产品',
    href: '/products/',
    children: PRODUCT_NAV,
  },
  { label: '定制开发', href: '/services/' },
  { label: '客户案例', href: '/cases/' },
  { label: '指南', href: '/guides/' },
  { label: '博客', href: '/blog/' },
  { label: '关于我们', href: '/about/' },
];

/** 页脚链接分组 */
export const FOOTER_LINKS: Record<string, NavChild[]> = {
  'AI 产品': [
    { label: 'Relayme 工作流', href: '/products/relayme/' },
    { label: '智能开发 Agent', href: '/products/ai-coding-agent/' },
    { label: '亚马逊数据助手', href: '/products/amazon-analytics/' },
    { label: '全部产品', href: '/products/' },
  ],
  '定制开发': [
    { label: 'AI Agent 开发', href: '/services/ai-agent/' },
    { label: 'AI 应用定制', href: '/services/ai-app/' },
    { label: 'LLM 集成与 RAG', href: '/services/llm-rag/' },
  ],
  '资源': [
    { label: '开发指南', href: '/guides/' },
    { label: '技术博客', href: '/blog/' },
    { label: '客户案例', href: '/cases/' },
    { label: '常见问题', href: '/faq/' },
  ],
  '公司': [
    { label: '关于我们', href: '/about/' },
    { label: '联系我们', href: '/contact/' },
  ],
};
