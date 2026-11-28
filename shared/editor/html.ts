import {editorLink} from './url';
import {editorImage,imageToken} from './images';
export {editorLink} from './url';

/** Only these elements are reconstructed. No input element or arbitrary attribute is adopted. */
const allowed = new Set('p div br strong b em i u s strike h1 h2 h3 ul ol li blockquote pre code a table thead tbody tfoot tr th td caption'.split(' '));
const discard = new Set('script style template iframe object embed noscript textarea title'.split(' '));

function copyChildren(source: Node, dest: Node, doc: Document, writing: boolean) {
  for (const child of Array.from(source.childNodes)) {
    if (child.nodeType === 3) { dest.appendChild(doc.createTextNode(child.nodeValue ?? '')); continue; }
    if (child.nodeType !== 1) continue;
    const el = child as HTMLElement, tag = el.localName;
    if (el.namespaceURI !== 'http://www.w3.org/1999/xhtml' || discard.has(tag)) continue;
    if ((writing && tag === 'img') || (!writing && tag === 'span' && el.hasAttribute('data-bf-image'))) {
      const src = editorImage(el.getAttribute(writing ? 'src' : 'data-bf-image') ?? '');
      if (src) {
        const alt = el.getAttribute(writing ? 'alt' : 'aria-label') ?? '';
        if (writing) dest.appendChild(imageToken(doc,src,alt));
        else { const img = doc.createElement('img'); img.setAttribute('src',src); img.alt = alt; dest.appendChild(img); }
      }
      continue;
    }
    const href = tag === 'a' && editorLink(el.getAttribute('href') ?? '');
    if (!allowed.has(tag) || (tag === 'a' && !href)) { copyChildren(el, dest, doc, writing); continue; }
    const clean = doc.createElement(tag);
    if (href) clean.setAttribute('href', href);
    if (['rtl','ltr','auto'].includes(el.dir)) clean.dir = el.dir;
    if (['left','center','right','justify'].includes(el.style.textAlign)) clean.style.textAlign = el.style.textAlign;
    copyChildren(el, clean, doc, writing);
    dest.appendChild(clean);
  }
}

export function readEditorHtml(area: HTMLElement) {
  const inert = area.ownerDocument.createElement('template').content.ownerDocument;
  const clean = inert.createElement('div');
  copyChildren(area, clean, inert, false);
  return clean.innerHTML === '<br>' ? '' : clean.innerHTML;
}

export function writeEditorHtml(area: HTMLElement, html: string) {
  const doc = area.ownerDocument, template = doc.createElement('template');
  template.innerHTML = html; // Inert parse only; never attach this fragment.
  const clean = doc.createDocumentFragment();
  copyChildren(template.content, clean, doc, true);
  area.replaceChildren(clean);
}
