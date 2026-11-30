/** Every page with its title, for the social images (and anything else that needs the full list). */
import { getCollection } from 'astro:content';
import { pageCopy } from './content';
import { docsFor, postsFor, legalFor, slugOf } from './collections';
import { fill } from './fill';
import { plain } from './inline';

const yamlPages: [path: string, copy: string][] = [
  ['index', 'home'], ['pricing', 'pricing'], ['download', 'download'], ['thanks', 'thanks'], ['features', 'features'],
  ['privacy', 'privacy'], ['for-non-native-speakers', 'non-native'], ['how-we-measure', 'how-we-measure'],
  ['about', 'about'], ['press', 'press'], ['docs', 'docs'], ['blog', 'blog'], ['changelog', 'changelog'],
];

export async function allPages(): Promise<{ slug: string; title: string; kicker: string }[]> {
  const out: { slug: string; title: string; kicker: string }[] = [];
  for (const [slug, copy] of yamlPages) {
    try {
      const c = await pageCopy(copy, 'en');
      out.push({ slug, title: plain(c.headline ?? c.hero?.headline ?? c.meta.title), kicker: '' });
    } catch { /* page copy not written yet */ }
  }
  for (const d of await docsFor('en')) out.push({ slug: `docs/${slugOf(d.id)}`, title: fill(d.data.title), kicker: 'Help centre' });
  const posts = await postsFor('en');
  for (const p of posts) out.push({ slug: `blog/${slugOf(p.id)}`, title: fill(p.data.title), kicker: 'Blog' });
  for (const tag of new Set(posts.flatMap((p) => p.data.tags))) out.push({ slug: `blog/tags/${tag}`, title: `Articles about ${tag}`, kicker: 'Blog' });
  for (const l of await legalFor('en')) out.push({ slug: `legal/${slugOf(l.id)}`, title: fill(l.data.title), kicker: 'Legal' });
  for (const c of await getCollection('compare')) out.push({ slug: `compare/${c.id}`, title: fill(`{product} vs ${c.data.name}`), kicker: 'Compare' });
  out.push({ slug: '404', title: 'Page not found', kicker: '' });
  return out;
}
