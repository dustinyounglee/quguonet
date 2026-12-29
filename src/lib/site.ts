/**
 * 全站常量 — 品牌 / 联系方式 / 导航 / 统计 / 客户
 * 单一数据源，组件与 schema 统一从此读取，避免文案漂移。
 */

export const WHATSAPP_SUMMARY =
  '客户发来 WhatsApp 消息，AI 自动回复常见问题。遇到答不上来的问题，业务员在 App 里接手。AI 会自动学习这次人工回复，下次遇到类似问题时参考它继续跟进。';

export const WHATSAPP_FAQ = {
  q: 'WhatsApp 客户问到 AI 答不上来的问题怎么办？',
  a: '对话会转给业务员。业务员在 App 里查看上下文，直接回复客户。AI 会自动学习这次答复，下次遇到类似问题时就能参考它继续跟进。',
};

export const SITE = {
  name: '趣果科技',
  nameEn: 'Quguonet',
  legalName: '佛山市趣果网络科技有限公司',
  url: 'https://quguonet.com',
  locale: 'zh-CN',
  founded: '2013',
  aiPivotYear: '2024',
  qualification: '国家高新技术企业',
  enterprisesServed: '300',
  projectsDelivered: '2000',
  inventionPatents: 3,
  softwareCopyrights: 33,
  description:
    '佛山市趣果网络科技有限公司扎根佛山顺德，服务大湾区及中国内地外贸工厂与 B2B 企业，提供外贸独立站建设、海外 GEO / Google SEO 获客优化、趣果私邮 AI 企业邮箱、WhatsApp 接入及软硬件定制开发。',
  slogan: '外贸独立站、海外 GEO / SEO、AI 企业邮箱与 WhatsApp 接入',
  // 联系方式（dustin@ 为对外咨询邮箱）
  email: 'dustin@quguonet.com',
  phone: '400-865-0758',
  address: '佛山市顺德区大良街道近良社区同晖路83号嘉德新地楼3座408',
  addressHK: 'FLAT/RM 1101, 11/F, TOWER 1, CHEUNG SHA WAN PLAZA, 833 CHEUNG SHA WAN ROAD, LAI CHI KOK, KL, HONG KONG',
  hours: '周一至周五 9:00–18:30',
  icp: '粤ICP备14025116号-1',
  icpUrl: 'https://beian.miit.gov.cn/',
  // sameAs：实体权威外链（百度百科 / 天眼查 / 公众号等），上线后补全以增强 GEO 实体一致性
  sameAs: [] as string[],
} as const;

/** 公司真实沉淀数据条 */
export const STATS = [
  { value: '13', label: '始于 2013 · 国家高新', suffix: '年' },
  { value: SITE.enterprisesServed, label: '历年服务企业', suffix: '+' },
  { value: SITE.projectsDelivered, label: '累计交付项目', suffix: '+' },
  { value: String(SITE.inventionPatents + SITE.softwareCopyrights), label: '3 发明专利 · 33 软著', suffix: '项' },
] as const;

/** 国家高新、发明专利与软件著作权沉淀 */
export const CREDENTIALS = {
  qualification: {
    badge: '权威认定',
    title: '国家高新技术企业',
    desc: '长期坚持核心技术自主研发，拥有持续工程化交付与平台级产品迭代能力，佛山总部与香港办公室双地协同运作。',
  },
  patents: {
    count: SITE.inventionPatents,
    badge: '核心技术壁垒',
    title: `${SITE.inventionPatents} 项国家发明专利`,
    items: [
      {
        count: '2 项',
        domain: '企业邮箱方向发明专利',
        desc: '深耕企业邮件底层架构、安全通信与业务处理机制，直接构筑「趣果私邮 AI 企业邮箱」的核心技术底座。',
      },
      {
        count: '1 项',
        domain: 'ERP 企业信息化发明专利',
        desc: '源自多年制造业与企业信息化实战，沉淀复杂业务流程建模、数据协同与系统工程能力。',
      },
    ],
  },
  copyrights: {
    count: SITE.softwareCopyrights,
    badge: '全栈自主研发',
    title: `${SITE.softwareCopyrights} 项软件著作权`,
    desc: '完整记录趣果科技自 2013 年以来在企业软件、产业数字化、物联网及 AI 标准产品上的持续原创积累。',
    domains: [
      'AI 标准软件与工作流',
      '企业邮箱与 IM 通讯',
      'ERP 企业信息化',
      '小程序电商系统',
      '音视频直播平台',
      '智慧园区管控',
      'IoT 物联网云平台',
    ],
  },
} as const;

/** 2013–至今 四阶段发展沿革 */
export const MILESTONES = [
  {
    step: '01',
    period: '2013 起',
    stage: '工程筑基',
    title: '企业级软件定制与 ERP / IM 信息化深耕',
    desc: `${SITE.legalName}在广东佛山顺德起步，扎根大湾区制造、金融与政企一线。从企业软件工程交付出发，深入打磨 ERP、IM 即时通讯等核心企业信息化系统，服务美的、中国农业银行、顺德农商银行、联合光电等 ${SITE.enterprisesServed}+ 企业与 ${SITE.projectsDelivered}+ 项目，锤炼出高可靠工程能力并沉淀 ERP 方向发明专利。`,
    tags: ['企业软件工程', 'ERP 信息化', 'IM 即时通讯', '金融与制造交付'],
    highlight: false,
  },
  {
    step: '02',
    period: '业务拓展期',
    stage: '多场景实战',
    title: '小程序电商、音视频直播与智慧园区规模落地',
    desc: '顺应移动商业与产业数字化浪潮，团队将工程能力延伸至高并发与强交互场景——深度沉淀小程序电商商业闭环、音视频直播流媒体系统及智慧园区综合管理平台，在多端体验、实时音视频处理与大型政企内网交付上形成系统化积累。',
    tags: ['小程序电商', '音视频直播', '智慧园区', '高并发架构'],
    highlight: false,
  },
  {
    step: '03',
    period: '平台化跃迁',
    stage: '产品与资质成型',
    title: '打造「趣果云」IoT 品牌，获评国家高新技术企业',
    desc: '从定制交付向自有平台与软硬件一体化升级，推出旗下物联网品牌「趣果云」，覆盖联网电路板、云端设备管理、移动支付与多租户运营平台。期间获评国家高新技术企业，累计取得 3 项发明专利（2 项企业邮箱、1 项 ERP）与 33 项软件著作权，并建立香港办公室服务跨境业务。',
    tags: ['趣果云 IoT', '软硬件一体化', '国家高新技术企业', '3 发明专利 · 33 软著'],
    highlight: false,
  },
  {
    step: '04',
    period: '2024 至今',
    stage: '全面押注 AI',
    title: '汇聚十三年技术底座，专注自研 AI 产品与标准软件',
    desc: '2024 年起，趣果科技全面转向以产品为核心的 AI 赛道，把十余年在企业邮箱、ERP / IM、电商视觉、多媒体直播与私有化交付上的深厚积累转化为开箱即用的标准软件——推出 Relayme 视觉 AI 工作流（国内 / 国际双站）、趣果私邮 AI 企业邮箱，以及智能开发 Agent 与亚马逊 AI 数据分析助手。',
    tags: ['全面押注 AI', 'Relayme 视觉工作流', '趣果私邮', '标准软件产品'],
    highlight: true,
  },
] as const;

/** 十三年沉淀如何反哺今天的 AI 产品 */
export const HERITAGE_TO_AI = [
  {
    icon: 'mail',
    from: '2 项邮箱发明专利 + ERP / IM 企业信息化',
    to: '成就「趣果私邮 AI 企业邮箱」',
    desc: '真正懂企业级通信协议、业务流程与商业数据主权，不止套壳调用模型 API，而是能落到自有服务器 / NAS 与内网大模型的可靠企业邮局。',
    href: '/products/ai-email/',
    linkLabel: '了解趣果私邮',
  },
  {
    icon: 'layers',
    from: '小程序电商 + 音视频直播多媒体工程',
    to: '成就「Relayme 视觉 AI 工作流」',
    desc: '长期服务电商转化与音视频流媒体业务，让我们深知品牌出图出片要的是可控、可核对、可批量复用，而不是一次性的盲抽玩具。',
    href: '/products/relayme/',
    linkLabel: '了解 Relayme',
  },
  {
    icon: 'iot',
    from: '智慧园区 + 趣果云 IoT + 2000+ 项目交付',
    to: '保障长期稳定的标准软件迭代',
    desc: '经历过银行、制造业龙头、智慧园区与硬件终端的长期在线考验，以国家高新技术企业的工程纪律与 33 项软著积累持续打磨每一款 AI 产品。',
    href: '/about/#credentials',
    linkLabel: '查看资质与专利',
  },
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

export type NavChild = { label: string; href: string; desc?: string; icon?: string; badge?: string };
export type NavItem = { label: string; href: string; external?: boolean; children?: NavChild[] };

export const IOT = {
  name: '趣果云',
  url: 'https://www.quguoyun.cn/',
  summary: '趣果科技旗下物联网品牌，为硬件厂商和设备运营方提供联网电路板、设备管理、移动支付与运营平台。',
  capabilities: ['联网电路板方案', '云端设备管理', '移动支付对接', '多租户运营平台'],
};

export const BUSINESS = [
  {
    label: '海外获客', title: '海外 GEO / SEO 与独立站', icon: 'compass', href: '/global/',
    benefit: '让海外买家找到产品并询价',
    desc: '为中国制造工厂与 B2B 外贸企业建设高速多语言独立站，通过 Google SEO 与海外 GEO 优化承接 OEM/ODM 采购词，持续获取有效询盘。',
    link: '查看建站与 GEO 方案',
  },
  {
    label: '企业邮箱', title: '趣果私邮 AI 企业邮箱', icon: 'mail', href: '/products/ai-email/',
    benefit: '用 AI 整理邮件中的采购要求',
    desc: '依托 2 项企业邮箱发明专利，自动识别询盘、提炼型号数量交期并生成多语言回复草稿，邮件存放在自有服务器或 NAS，自助部署免费，海外中继按年订阅。',
    link: '查看功能与中继价格',
  },
  {
    label: 'WhatsApp AI 客服', title: 'WhatsApp AI 客服', icon: 'message', href: '/products/whatsapp/',
    benefit: '让 AI 学会回答客户的新问题',
    desc: WHATSAPP_SUMMARY,
    link: '查看 AI 如何跟进客户',
  },
];

export const NAV: NavItem[] = [
  { label: '企业邮箱', href: '/products/ai-email/' },
  {
    label: '海外获客',
    href: '/global/',
    children: [
      { label: '海外获客总览', href: '/global/', desc: '大湾区及内地工厂出海独立站与询盘方案', icon: 'compass' },
      { label: '外贸独立站建设', href: '/global/b2b-website/', desc: '高速静态多语言站，围绕型号与 OEM 询价设计', icon: 'rocket' },
      { label: '海外 GEO 优化', href: '/global/overseas-geo/', desc: '围绕采购问题优化内容，跟踪 AI 引用', icon: 'sparkles' },
      { label: '外贸 Google SEO', href: '/global/overseas-seo/', desc: '围绕海外采购词优化网站与产品页', icon: 'chart' },
      { label: '服务与报价', href: '/pricing/', icon: 'document' },
      { label: '外贸实战指南', href: '/guides/', icon: 'compass' },
      { label: '外贸与技术博客', href: '/blog/', icon: 'document' },
    ],
  },
  { label: 'WhatsApp', href: '/products/whatsapp/' },
  { label: '软硬件定制开发', href: '/custom/' },
  { label: '客户案例', href: '/cases/' },
  {
    label: '关于我们',
    href: '/about/',
    children: [
      { label: '联系趣果', href: '/contact/', icon: 'phone' },
      { label: '常见问题', href: '/faq/', icon: 'message' },
      { label: '关于趣果科技', href: '/about/', desc: '始于 2013 · 国家高新 · 3 项发明专利 · 33 软著', icon: 'award' },
      { label: '全部产品目录', href: '/products/', desc: '外贸核心产品与其他自研 AI 软件总览', icon: 'cube' },
      { label: 'Relayme 视觉 AI 工作流', href: '/products/relayme/', icon: 'layers' },
      { label: '智能开发 Agent', href: '/products/ai-coding-agent/', icon: 'agent' },
      { label: '亚马逊数据助手', href: '/products/amazon-analytics/', icon: 'chart' },
      { label: '趣果云物联网', href: IOT.url, icon: 'iot' },
      { label: '历年定制项目档案', href: '/services/', icon: 'database' },
    ],
  },
];

export const FOOTER_LINKS: Record<string, NavChild[]> = {
  '海外获客方案': [
    { label: '海外 GEO / SEO 总览', href: '/global/' },
    { label: '外贸独立站建设', href: '/global/b2b-website/' },
    { label: '海外 GEO 优化', href: '/global/overseas-geo/' },
    { label: '外贸 Google SEO 优化', href: '/global/overseas-seo/' },
    { label: '多行业出海实测案例', href: '/cases/' },
  ],
  '外贸软件与接入': [
    { label: '趣果私邮 AI 企业邮箱', href: '/products/ai-email/' },
    { label: 'WhatsApp AI 客服', href: '/products/whatsapp/' },
    { label: '全部产品目录', href: '/products/' },
    { label: '趣果私邮官网', href: 'https://quguo.email' },
    { label: '趣果云物联网', href: IOT.url },
  ],
  '实战内容与问答': [
    { label: '外贸与 GEO 实战指南', href: '/guides/' },
    { label: '外贸独立站与 GEO 复盘', href: '/blog/' },
    { label: '客户与场景案例', href: '/cases/' },
    { label: '常见问题 FAQ', href: '/faq/' },
  ],
  '公司与联系': [
    { label: '软硬件定制开发', href: '/custom/' },
    { label: '服务与报价', href: '/pricing/' },
    { label: '关于趣果科技', href: '/about/' },
    { label: '历年定制项目档案', href: '/services/' },
    { label: '联系与商务咨询', href: '/contact/' },
    { label: 'Relayme 国内版', href: 'https://relayme.cn' },
  ],
};
