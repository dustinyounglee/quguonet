import { defineCollection, z } from 'astro:content';
import { blogTopics, articleContacts } from './lib/blogTopics';
import { glob } from 'astro/loaders';

/**
 * Astro 6 内容层（Content Layer API）
 * - services：服务作为「数据」，单源驱动首页栏目、导航、服务详情页与 Service/FAQPage schema
 * - cases / guides / blog：Markdown 长内容，render() 渲染正文
 */

function keysOf<T extends object>(values: T) {
  type Key = Extract<keyof T, string>;
  return Object.keys(values) as [Key, ...Key[]];
}

const faqItem = z.object({ q: z.string(), a: z.string() });

const services = defineCollection({
  loader: glob({ pattern: '**/*.{json,yaml,yml}', base: './src/content/services' }),
  schema: z.object({
    slug: z.string(),
    name: z.string(),
    seoTitle: z.string().optional(),
    shortName: z.string(),
    order: z.number().default(0),
    // 'agent' | 'app' | 'llm' | 'iot' —— 用于选取内置 SVG 图标
    icon: z.string(),
    // 'service' | 'solution' —— 页型区分（/services 或 /solutions）
    kind: z.enum(['service', 'solution']).default('service'),
    tagline: z.string(),
    summary: z.string(),
    heroAnswer: z.string(), // GEO：40–60 字「一句话答案」
    keywords: z.string().optional(),
    painPoints: z.array(z.string()).default([]),
    features: z.array(z.object({ title: z.string(), desc: z.string(), icon: z.string().optional() })),
    stack: z.array(z.string()).default([]),
    process: z.array(z.object({ step: z.string(), desc: z.string() })).default([]),
    pricingNote: z.string().optional(),
    faqs: z.array(faqItem).default([]),
    relatedGuides: z.array(z.string()).default([]),
    relatedCases: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
  }),
});

const cases = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    client: z.string().optional(),
    industry: z.string(),
    summary: z.string(),
    challenge: z.string(),
    solution: z.string(),
    results: z.array(z.object({ metric: z.string(), value: z.string() })).default([]),
    stack: z.array(z.string()).default([]),
    services: z.array(z.string()).default([]), // 关联 service slug
    cover: z.string().optional(),
    keywords: z.string().optional(),
    pubDate: z.coerce.date(),
    order: z.number().default(0),
    draft: z.boolean().default(false),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    answer: z.string(), // GEO：页顶一句话答案
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('趣果科技'),
    keywords: z.string().optional(),
    order: z.number().default(0),
    relatedServices: z.array(z.string()).default([]),
    faqs: z.array(faqItem).default([]),
    draft: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    answer: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('趣果科技'),
    topic: z.enum(keysOf(blogTopics)).optional(),
    consult: z.enum(keysOf(articleContacts)).optional(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    keywords: z.string().optional(),
    pillar: z.string().optional(), // 所属支柱指南 slug（集群内链）
    faqs: z.array(faqItem).default([]),
    draft: z.boolean().default(false),
  }),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.{json,yaml,yml}', base: './src/content/products' }),
  schema: z.object({
    slug: z.string(),
    name: z.string(),
    seoTitle: z.string().optional(),
    shortName: z.string(),
    order: z.number().default(0),
    icon: z.string(),
    category: z.string(),
    tagline: z.string(),
    summary: z.string(),
    heroAnswer: z.string(), // GEO：一句话答案
    keywords: z.string().optional(),
    // 选用哪个内置 UI mockup
    mockup: z.enum(['chat', 'knowledge', 'doc', 'dashboard', 'content', 'workflow', 'code', 'amazon', 'email', 'imagegen']).default('chat'),
    // 产品自有官网（如 relayme.ai）；存在时渲染「访问官网」按钮
    externalUrl: z.string().optional(),
    externalLabel: z.string().optional(),
    additionalLinks: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
    planned: z.boolean().default(false),
    offers: z.array(z.object({ name: z.string(), price: z.number().nonnegative(), priceCurrency: z.string() })).optional(),
    stats: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
    gallery: z.array(z.object({ src: z.string(), alt: z.string() })).optional(),
    highlights: z.array(z.object({ title: z.string(), desc: z.string(), icon: z.string().optional() })).default([]),
    scenarios: z.array(z.string()).default([]),
    features: z.array(z.object({ title: z.string(), desc: z.string() })).default([]),
    pricingNote: z.string().optional(),
    faqs: z.array(faqItem).default([]),
    relatedServices: z.array(z.string()).default([]),
    relatedCases: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
  }),
});

export const collections = { services, cases, guides, blog, products };
