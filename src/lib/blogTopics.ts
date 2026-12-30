export const blogTopics = {
  models: '豆包、火山方舟与企业系统接入',
  video: '抖音电商与 AI 商品视频',
  buying: 'AI 定制开发、报价与验收',
  factory: '佛山与大湾区制造业应用',
} as const;

export const articleContacts = {
  custom: {
    topic: '软硬件定制开发', href: '/custom/', label: '了解定制开发',
    title: '想把 AI 接到现有系统里？',
    hint: '说说现在用的系统、最费时的一步，以及结果由谁确认。无需提交真实订单或账号。',
  },
  email: {
    topic: '趣果私邮 AI 企业邮箱', href: '/products/ai-email/', label: '了解趣果私邮',
    title: '想梳理团队的询盘与邮件流程？',
    hint: '告诉我们邮箱用户数、现有收发方式和最容易漏掉的询盘类型。请勿发送客户原信。',
  },
  video: {
    topic: 'Relayme 视觉 AI 工作流', href: '/products/relayme/', label: '了解 Relayme',
    title: '准备制作一批商品素材？',
    hint: '说明商品类型、现有图片、每月成片数量和审核要求，先判断哪些镜头可以复用。',
  },
} as const;
