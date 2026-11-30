import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { postsFor, slugOf } from '~/lib/collections';
import { fill } from '~/lib/fill';
import { localisedPath } from '~/i18n';

export async function GET(context: APIContext) {
  const posts = (await postsFor('en')).filter((p) => !p.data.draft);
  return rss({
    title: fill('{product} blog'),
    description: 'Typing, privacy and writing clear English at work.',
    site: context.site!,
    items: posts.map((p) => ({
      title: fill(p.data.title),
      description: fill(p.data.description),
      pubDate: p.data.pubDate,
      link: localisedPath(`/blog/${slugOf(p.id)}`),
      categories: p.data.tags,
    })),
    customData: '<language>en-gb</language>',
  });
}
