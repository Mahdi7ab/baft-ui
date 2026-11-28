/** The editing surface holds inert tokens, not network-bearing img elements. Native
 * undo, clipboard fragments and model writes cannot load a URL by themselves. */
import {editorLink} from './url';

export function editorImage(value: string) {
  const url = editorLink(value);
  return url && /^(?:https?:\/\/|\/)/i.test(url) ? url : null;
}
export function imageToken(doc: Document, src: string, alt: string) {
  const token = doc.createElement('span');
  token.dataset.bfImage = src; token.contentEditable = 'false'; token.setAttribute('role','img');
  token.setAttribute('aria-label',alt); token.textContent = alt || '▧';
  return token;
}

/** Preview nodes live outside the undoable/serialized light DOM. Revocation
 * clears all previously mounted previews, even if native undo detached a token. */
export function imagePreviews(area: HTMLElement) {
  const active = new Map<HTMLElement,HTMLImageElement>();
  return (enabled: boolean) => {
    for (const [token,img] of active) {
      if (!enabled || !area.contains(token) || token.dataset.bfImage !== img.getAttribute('src')) {
        img.removeAttribute('src'); img.replaceWith(area.ownerDocument.createElement('slot')); active.delete(token);
      }
    }
    if (!enabled) return;
    for (const token of area.querySelectorAll<HTMLElement>('span[data-bf-image]')) {
      const src = editorImage(token.dataset.bfImage ?? '');
      if (!src || active.has(token)) continue;
      let resolved: URL;
      try { resolved = new URL(src,area.ownerDocument.baseURI); } catch { continue; }
      if (!['http:','https:'].includes(resolved.protocol)) continue;
      const img = area.ownerDocument.createElement('img');
      img.alt = token.getAttribute('aria-label') ?? ''; img.referrerPolicy = 'no-referrer';
      img.loading = 'lazy'; img.style.maxInlineSize = '100%'; img.style.height = 'auto';
      (token.shadowRoot ?? token.attachShadow({mode:'open'})).replaceChildren(img);
      active.set(token,img); img.setAttribute('src',src);
    }
  };
}
