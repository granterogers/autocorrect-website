import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { releases } from '~/lib/collections';
import { fill } from '~/lib/fill';
import { localisedPath } from '~/i18n';

export async function GET(context: APIContext) {
  const list = (await releases()).filter((r) => !r.data.draft);
  return rss({
    title: fill('{product} changelog'),
    description: fill('New releases of {product}.'),
    site: context.site!,
    items: list.map((r) => ({
      title: fill(`{product} ${r.data.version}`),
      description: fill(r.data.summary),
      pubDate: r.data.date,
      link: `${localisedPath('/changelog')}#v${r.data.version}`,
    })),
    customData: '<language>en-gb</language>',
  });
}
