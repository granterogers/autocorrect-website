/** A file in public/ (e.g. '/media/demo.mp4') with the site's base path, so the site also works under a sub-path. */
export function asset(p: string) {
  if (!p || /^https?:/.test(p)) return p;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${p.startsWith('/') ? p : `/${p}`}`;
}
