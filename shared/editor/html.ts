/** Only these elements are reconstructed. No input element or arbitrary attribute is adopted. */
const allowed = new Set('p div br strong b em i u s strike h1 h2 h3 ul ol li blockquote pre code a'.split(' '));
const discard = new Set('script style template iframe object embed noscript textarea title'.split(' '));

export function editorLink(value: string): string | null {
  const url = value.trim();
  if (!url || /[\s\u0000-\u001f\u007f-\u009f\\]/u.test(url) || /%(?![\da-f]{2})/i.test(url)) return null;
  if (/^\/(?!\/)|^#|^(mailto|tel):[^/?#]/i.test(url)) return url;
  if (!/^https?:\/\/[^/?#]+(?:[/?#]|$)/i.test(url)) return null;
  try { return new URL(url).hostname ? url : null; } catch { return null; }
}

function copyChildren(source: Node, dest: Node, doc: Document) {
  for (const child of Array.from(source.childNodes)) {
    if (child.nodeType === 3) { dest.appendChild(doc.createTextNode(child.nodeValue ?? '')); continue; }
    if (child.nodeType !== 1) continue;
    const el = child as HTMLElement, tag = el.localName;
    if (el.namespaceURI !== 'http://www.w3.org/1999/xhtml' || discard.has(tag)) continue;
    const href = tag === 'a' && editorLink(el.getAttribute('href') ?? '');
    if (!allowed.has(tag) || (tag === 'a' && !href)) { copyChildren(el, dest, doc); continue; }
    const clean = doc.createElement(tag);
    if (href) clean.setAttribute('href', href);
    if (['rtl','ltr','auto'].includes(el.dir)) clean.dir = el.dir;
    if (['left','center','right','justify'].includes(el.style.textAlign)) clean.style.textAlign = el.style.textAlign;
    copyChildren(el, clean, doc);
    dest.appendChild(clean);
  }
}

export function readEditorHtml(area: HTMLElement) {
  const clean = area.ownerDocument.createElement('div');
  copyChildren(area, clean, area.ownerDocument);
  return clean.innerHTML === '<br>' ? '' : clean.innerHTML;
}

export function writeEditorHtml(area: HTMLElement, html: string) {
  const doc = area.ownerDocument, template = doc.createElement('template');
  template.innerHTML = html; // Inert parse only; never attach this fragment.
  const clean = doc.createDocumentFragment();
  copyChildren(template.content, clean, doc);
  area.replaceChildren(clean);
}
