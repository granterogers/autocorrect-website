import { visit } from 'unist-util-visit';
import { fill } from './fill';
import { site } from '../config/site';

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Fills {product}, {trialDays} and the other site tokens inside Markdown (docs, blog, changelog, legal), so those
 * files never hard-code the name or a price. Front-matter titles are filled where they're rendered.
 *
 * HTML comments are editor notes and never reach the live site. `<!-- CHECK: … -->` and `<!-- VERIFY: … -->` notes
 * show as yellow TODO markers while PUBLIC_SHOW_TODOS is on, so they can't be missed in a preview.
 */
export default function remarkTokens() {
  return (tree: any) => {
    visit(tree, 'html', (node: any) => {
      const note = /^<!--\s*(CHECK|VERIFY|TODO)\b:?\s*([\s\S]*?)\s*-->$/.exec(node.value.trim());
      if (note && site.flags.showTodos) node.value = `<p class="todo">${esc(note[1])}: ${esc(note[2])}</p>`;
      else if (/^<!--[\s\S]*-->$/.test(node.value.trim())) node.value = '';
    });
    visit(tree, (node: any) => {
      if ((node.type === 'text' || node.type === 'inlineCode' || node.type === 'code' || node.type === 'html') && typeof node.value === 'string') {
        node.value = fill(node.value);
      }
      if ((node.type === 'link' || node.type === 'image') && typeof node.url === 'string') {
        node.url = decodeURIComponent(node.url).includes('{') ? fill(decodeURIComponent(node.url)) : node.url;
      }
      if (node.type === 'image' && typeof node.alt === 'string') node.alt = fill(node.alt);
    });
  };
}
