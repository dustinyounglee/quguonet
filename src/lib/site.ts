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
    '趣果科技开发 Relayme 视觉 AI 工作流和趣果私邮 AI 企业邮箱，面向创作者、品牌与外贸团队提供标准软件。旗下趣果云面向硬件厂商和设备运营方提供物联网产品。',
  slogan: '视觉 AI 工作流与企业邮箱',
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

export const IOT = {
  name: '趣果云',
  url: 'https://www.quguoyun.cn/',
  summary: '趣果科技旗下物联网品牌，为硬件厂商和设备运营方提供联网电路板、设备管理、移动支付与运营平台。',
};

export const PRODUCT_NAV: NavChild[] = [
  { label: 'Relayme 视觉 AI 工作流', href: '/products/relayme/' },
  { label: '趣果私邮 AI 企业邮箱', href: '/products/ai-email/' },
];

export const NAV: NavItem[] = [
  { label: '软件产品', href: '/products/', children: PRODUCT_NAV },
  { label: '物联网', href: IOT.url },
  { label: '应用案例', href: '/cases/' },
  { label: '技术指南', href: '/guides/' },
  { label: '关于趣果', href: '/about/' },
];

export const FOOTER_LINKS: Record<string, NavChild[]> = {
  '软件产品': [...PRODUCT_NAV, { label: '产品目录', href: '/products/' }],
  '旗下品牌': [{ label: '趣果云物联网', href: IOT.url }],
  '资源': [
    { label: '技术指南', href: '/guides/' },
    { label: '技术博客', href: '/blog/' },
    { label: '应用案例', href: '/cases/' },
    { label: '常见问题', href: '/faq/' },
  ],
  '公司': [
    { label: '关于趣果', href: '/about/' },
    { label: '技术档案', href: '/services/' },
    { label: '联系与支持', href: '/contact/' },
  ],
};
