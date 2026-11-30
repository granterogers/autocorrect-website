import { fill } from './fill';
import { localisedPath, type Locale } from '~/i18n';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Turns a content string into safe HTML: fills tokens, escapes everything, then allows only **bold**, `kbd`-style
 * shortcuts written as **Ctrl+Alt+Z** stay bold, and [text](/path) links. Internal links get the locale and base path.
 */
export function inline(text: string, locale: Locale = 'en') {
  let html = esc(fill(text));
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label: string, href: string) => {
    const url = href.startsWith('/') ? localisedPath(href, locale) : href;
    const ext = /^https?:/.test(href) ? ' rel="noopener"' : '';
    return `<a href="${url}"${ext}>${label}</a>`;
  });
  return html;
}

/** Plain text version (for meta tags and structured data): tokens filled, formatting removed. */
export function plain(text: string) {
  return fill(text).replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
}
