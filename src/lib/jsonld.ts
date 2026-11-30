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
