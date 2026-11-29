// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';
import { retiredPages } from './src/lib/retired.ts';

let buildDirectory = new URL('./dist/', import.meta.url);

// https://astro.build/config
export default defineConfig({
  site: 'https://quguonet.com',
  // 纯静态预渲染：百度蜘蛛少跑 JS + 利于 AI 引擎抓取；目录式 URL 保留权重
  output: 'static',
  build: { format: 'directory' },
  trailingSlash: 'ignore',
  image: {
    // Astro 6 稳定的响应式图片：自动 srcset/sizes + AVIF/WebP（Sharp）
    layout: 'constrained',
    responsiveStyles: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    {
      name: 'sitemap-output-directory',
      hooks: { 'astro:build:done': ({ dir }) => { buildDirectory = dir; } },
    },
    sitemap({
      i18n: undefined,
      filter: (url) => {
        const path = new URL(url).pathname.replace(/\/?$/, '/');
        // Tag hubs with multiple articles are indexable; match their rendered robots policy.
        if (path.startsWith('/blog/tags/')) {
          const html = readFileSync(new URL('.' + path + 'index.html', buildDirectory), 'utf8');
          return !html.includes('name="robots" content="noindex,');
        }
        return !retiredPages.some((page) => page.path === path);
      },
      changefreq: 'weekly',
      priority: 0.7,
      // 按页型分配权重，给搜索引擎更清晰的抓取与重要性信号
      serialize(item) {
        const path = new URL(item.url).pathname.replace(/\/$/, '') || '/';
        if (path === '/') {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        } else if (
          ['/products', '/services', '/guides', '/blog', '/cases', '/about', '/contact', '/faq'].includes(path)
        ) {
          // 一级栏目首页
          item.priority = 0.8;
          item.changefreq = 'weekly';
        } else if (
          path.startsWith('/guides/') ||
          path.startsWith('/products/')
        ) {
          // 技术指南与软件产品页
          item.priority = 0.9;
          item.changefreq = 'monthly';
        } else if (path.startsWith('/services/')) {
          item.priority = 0.5;
          item.changefreq = 'yearly';
        } else if (path.startsWith('/blog/') || path.startsWith('/cases/')) {
          item.priority = 0.7;
          item.changefreq = 'monthly';
        }
        return item;
      },
    }),
  ],
});
