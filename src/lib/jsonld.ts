import { site } from '~/config/site';
import { plain } from './inline';

/** SoftwareApplication with offers from config. */
export function softwareApplication(url: string, description: string) {
  const p = site.pricing;
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: site.product.name,
    description,
    url,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: `Windows ${site.requirements.windows.join(', ')}`,
    downloadUrl: site.download.installerUrl,
    softwareVersion: site.download.version,
    publisher: { '@type': 'Person', name: site.publisher.legalName },
    offers: [
      { '@type': 'Offer', name: 'Basic', price: '0', priceCurrency: p.currency },
      { '@type': 'Offer', name: 'Pro Monthly', price: String(p.monthly.amount), priceCurrency: p.currency },
      { '@type': 'Offer', name: 'Pro Annual', price: String(p.annual.amount), priceCurrency: p.currency },
    ],
  };
}

export function faqPage(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: plain(i.q),
      acceptedAnswer: { '@type': 'Answer', text: plain(i.a) },
    })),
  };
}

/** BreadcrumbList for a trail of { label, url } (absolute URLs), starting after Home. */
export function breadcrumbList(home: string, items: { label: string; url: string }[]) {
  const all = [{ label: 'Home', url: home }, ...items];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((i, n) => ({ '@type': 'ListItem', position: n + 1, name: plain(i.label), item: i.url })),
  };
}

/** Article (blog posts). */
export function article(a: { title: string; description: string; url: string; image: string; published: Date; updated?: Date }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: plain(a.title),
    description: plain(a.description),
    mainEntityOfPage: a.url,
    image: a.image,
    datePublished: a.published.toISOString(),
    dateModified: (a.updated ?? a.published).toISOString(),
    author: { '@type': 'Person', name: site.publisher.maker },
    publisher: { '@type': 'Person', name: site.publisher.legalName },
  };
}
