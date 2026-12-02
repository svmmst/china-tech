import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await getCollection('posts');
  return rss({
    title: 'ChinaTechStack - Enterprise Tech, Legal & FinTech Guides',
    description: 'Technical blueprints, PIPL legal compliance, and FinTech architecture guides for multinational companies operating in China.',
    site: context.site?.toString() || 'https://china.740808.xyz',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/posts/${post.id}/`,
    })),
    customData: `<language>en-us</language>`,
  });
}
