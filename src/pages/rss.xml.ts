import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../lib/site';

export async function GET(context: { site: URL }) {
  const posts = await getCollection('blog', (p) => !p.data.draft);
  const guides = await getCollection('guides', (g) => !g.data.draft);

  const items = [
    ...posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: `/blog/${p.id}/`,
    })),
    ...guides.map((g) => ({
      title: g.data.title,
      description: g.data.description,
      pubDate: g.data.pubDate,
      link: `/guides/${g.id}/`,
    })),
  ].sort((a, b) => +b.pubDate - +a.pubDate);

  return rss({
    title: `${SITE.name} · 企业 AI 落地洞察`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items,
    customData: `<language>zh-cn</language>`,
  });
}
