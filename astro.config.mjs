// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { existsSync, readFileSync } from 'node:fs';
import { retiredPages } from './src/lib/retired.ts';

const BUILD_DATE = new Date().toISOString();

/** 读取 Markdown frontmatter 中的 updatedDate 或 pubDate，为 Sitemap 提供真实 lastmod */
function getContentLastmod(path) {
  const match = path.match(/^\/(blog|guides|cases)\/([^/]+)$/);
  if (!match) return BUILD_DATE;
  const [, collection, slug] = match;
  const file = new URL(`./src/content/${collection}/${slug}.md`, import.meta.url);
  if (!existsSync(file)) return BUILD_DATE;
  const raw = readFileSync(file, 'utf8');
  const fm = raw.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  const rawDate =
    fm.match(/^updatedDate:\s*['"]?([^\s'"]+)/m)?.[1] ??
    fm.match(/^pubDate:\s*['"]?([^\s'"]+)/m)?.[1];
  if (!rawDate) return BUILD_DATE;
  const parsed = new Date(rawDate);
  return Number.isNaN(parsed.getTime()) ? BUILD_DATE : parsed.toISOString();
}

const CORE_MONEY_PATHS = new Set([
  '/custom', '/pricing',
  '/global',
  '/global/b2b-website',
  '/global/overseas-geo',
  '/global/overseas-seo',
  '/products/ai-email',
  '/products/whatsapp',
  '/cases/xe-appliance',
  '/cases/union-optech',
  '/cases/eurorefurb',
]);

const EXPORT_CONTENT_PATHS = new Set([
  '/guides/overseas-b2b-geo-seo-guide',
  '/guides/foreign-trade-inquiry-system-guide',
  '/blog/how-xe-ranked-google-and-chatgpt',
  '/blog/b2b-export-website-selection',
  '/blog/buyout-vs-subscription-enterprise-email',
  '/blog/quguo-email-inquiry-workflow',
  '/blog/quguo-email-private-deploy',
  '/cases/foreign-trade-email-inquiry',
]);

// https://astro.build/config
export default defineConfig({
  site: 'https://quguonet.com',
  // 纯静态预渲染：利于 Googlebot、百度与 AI 引擎直接抓取完整 HTML；目录式 URL 集中权重
  output: 'static',
  build: { format: 'directory' },
  trailingSlash: 'ignore',
  image: {
    layout: 'constrained',
    responsiveStyles: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      i18n: undefined,
      filter: (url) => {
        const path = new URL(url).pathname.replace(/\/?$/, '/');
        // 标签页为聚合薄页面（noindex），不进入 Sitemap，避免分散抓取预算
        if (path.startsWith('/blog/tags/')) return false;
        return !retiredPages.some((page) => page.path === path);
      },
      changefreq: 'weekly',
      priority: 0.7,
      serialize(item) {
        const path = new URL(item.url).pathname.replace(/\/$/, '') || '/';
        item.lastmod = getContentLastmod(path);

        if (path === '/') {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        } else if (CORE_MONEY_PATHS.has(path)) {
          // 核心商业着陆页与主案例：最高页面优先级
          item.priority = 0.9;
          item.changefreq = 'weekly';
        } else if (EXPORT_CONTENT_PATHS.has(path)) {
          // 围绕外贸出海与企业邮箱的支柱指南与文章集群
          item.priority = 0.85;
          item.changefreq = 'monthly';
        } else if (
          ['/products', '/cases', '/guides', '/blog', '/about', '/contact', '/faq'].includes(path)
        ) {
          item.priority = 0.8;
          item.changefreq = 'weekly';
        } else if (path.startsWith('/services')) {
          // 历史工程档案，低权重保留
          item.priority = 0.5;
          item.changefreq = 'yearly';
        } else {
          // 其他历史产品、AI 通用指南与旧博客
          item.priority = 0.6;
          item.changefreq = 'monthly';
        }
        return item;
      },
    }),
  ],
});
