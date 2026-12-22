import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { published } from '../lib/writing';

export async function GET(context) {
  const posts = published(await getCollection('writing'));
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/personal-site/writing/${post.id}/`,
      categories: [post.data.lane, post.data.type, ...post.data.tags],
    })),
  });
}
