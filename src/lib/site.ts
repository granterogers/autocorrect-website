/** The only script on most pages: analytics events, dialogs and reduced-motion video pausing. */
type Plausible = (event: string, options?: { props?: Record<string, string> }) => void;
const track = (event: string, props?: Record<string, string>) => (window as unknown as { plausible?: Plausible }).plausible?.(event, props ? { props } : undefined);

// Any element with data-event="Name" sends that event when clicked; data-event-* attributes become props.
document.addEventListener('click', (e) => {
  const el = (e.target as Element | null)?.closest<HTMLElement>('[data-event]');
  if (!el) return;
  const props: Record<string, string> = {};
  for (const [k, v] of Object.entries(el.dataset)) if (k.startsWith('event') && k !== 'event' && v) props[k.slice(5).toLowerCase()] = v;
  track(el.dataset.event!, Object.keys(props).length ? props : undefined);
});

// <button data-open-dialog="id"> opens a <dialog>; [data-close-dialog] closes it; clicking the backdrop closes it.
document.addEventListener('click', (e) => {
  const target = e.target as Element | null;
  const opener = target?.closest<HTMLElement>('[data-open-dialog]');
  if (opener) document.querySelector<HTMLDialogElement>(`#${opener.dataset.openDialog}`)?.showModal();
  const closer = target?.closest('[data-close-dialog]');
  if (closer) closer.closest('dialog')?.close();
  if (target instanceof HTMLDialogElement && e instanceof MouseEvent) {
    const r = target.getBoundingClientRect();
    const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (outside && e.detail > 0) target.close();
  }
});
document.addEventListener('close', (e) => (e.target as Element).querySelectorAll?.('video').forEach((v) => v.pause()), true);

// <button data-copy="id"> copies the text of #id and briefly says "Copied".
document.addEventListener('click', async (e) => {
  const btn = (e.target as Element | null)?.closest<HTMLButtonElement>('[data-copy]');
  if (!btn) return;
  const src = document.getElementById(btn.dataset.copy!);
  if (!src) return;
  try {
    await navigator.clipboard.writeText(src.textContent?.trim() ?? '');
  } catch {
    const range = document.createRange(); range.selectNodeContents(src);
    const sel = getSelection(); sel?.removeAllRanges(); sel?.addRange(range);
    return;
  }
  const before = btn.textContent;
  btn.textContent = btn.dataset.copied ?? before;
  setTimeout(() => (btn.textContent = before), 2000);
});

// Looping videos stop when the visitor prefers reduced motion.
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll<HTMLVideoElement>('video[data-reduced-motion-pause]').forEach((v) => { v.autoplay = false; v.pause(); v.controls = true; });
}
