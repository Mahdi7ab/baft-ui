import {editorLink, readEditorHtml, writeEditorHtml} from './html';

export interface EditorOptions {
  label?: string; ariaLabel?: string; placeholder?: string; dir?: 'rtl' | 'ltr';
  readOnly?: boolean; disabled?: boolean; required?: boolean; showToolbar?: boolean; showCharacterCount?: boolean;
}
const tools = [
  ['undo','↶','واگرد'], ['redo','↷','بازانجام'], ['bold','B','ضخیم'], ['italic','I','مورب'],
  ['underline','U','زیرخط'], ['strikeThrough','S','خط‌خورده'], ['formatBlock','H1','عنوان یک','h1'],
  ['formatBlock','H2','عنوان دو','h2'], ['insertUnorderedList','• فهرست','فهرست نشانه‌دار'],
  ['insertOrderedList','۱. فهرست','فهرست شماره‌دار'], ['formatBlock','❝','نقل قول','blockquote'],
  ['formatBlock','</>','قطعه کد','pre'], ['justifyRight','راست','راست‌چین'], ['justifyCenter','وسط','وسط‌چین'],
  ['justifyLeft','چپ','چپ‌چین'], ['justifyFull','تراز','تراز دوطرفه'], ['link','پیوند','درج پیوند'],
  ['unlink','حذف پیوند','حذف پیوند'], ['removeFormat','پاک‌سازی','پاک‌سازی قالب‌بندی'],
];

/** The native editing host owns its descendants: never reconcile them on input or IME updates. */
export function mountEditor(host: HTMLElement, change: (html: string) => void, touched: () => void) {
  const doc = host.ownerDocument;
  function add<K extends keyof HTMLElementTagNameMap>(parent: HTMLElement, tag: K, cls?: string) {
    const el = doc.createElement(tag); parent.append(el); if (cls) el.className = cls; return el;
  }
  const field = add(host,'div','bf-editor'), label = add(field,'div','bf-editor-label');
  const shell = add(field,'div','bf-editor-shell'), toolbar = add(shell,'div','bf-editor-tools');
  toolbar.setAttribute('role','group'); toolbar.setAttribute('aria-label','ابزارهای ویرایش متن');
  const panel = add(shell,'div','bf-editor-link'), urlLabel = add(panel,'label');
  urlLabel.textContent = 'نشانی پیوند'; const url = add(urlLabel,'input'); url.dir = 'ltr'; url.type = 'url';
  const apply = add(panel,'button'), cancel = add(panel,'button'), error = add(panel,'small');
  apply.type = cancel.type = 'button'; apply.textContent = 'اعمال'; cancel.textContent = 'انصراف';
  error.setAttribute('role','alert'); panel.hidden = true;
  const area = add(shell,'div','bf-editor-content'), footer = add(shell,'div','bf-editor-footer');
  area.setAttribute('role','textbox'); area.setAttribute('aria-multiline','true');
  let locked = false, last = '', saved: Range | null = null;
  const selection = () => doc.getSelection();
  function localRange() {
    const sel = selection(); if (!sel?.rangeCount) return null;
    const r = sel.getRangeAt(0); return area.contains(r.commonAncestorContainer) ? r : null;
  }
  function restore() {
    const previous = saved; area.focus(); const sel = selection(); if (!sel) return false;
    let range = previous && area.contains(previous.commonAncestorContainer) ? previous : localRange();
    if (!range) { range = doc.createRange(); range.selectNodeContents(area); range.collapse(false); }
    sel.removeAllRanges(); sel.addRange(range); return true;
  }
  function count() { footer.textContent = `${Array.from(area.innerText || '').length} نویسه`; }
  function emit() {
    if (locked) return;
    const html = readEditorHtml(area); count(); if (html !== last) { last = html; change(html); }
  }
  function close() { panel.hidden = true; error.textContent = ''; url.removeAttribute('aria-invalid'); }
  function openLink() {
    if (locked || !restore()) return;
    saved = localRange()?.cloneRange() ?? null;
    panel.hidden = false; url.value = ''; url.focus();
  }
  function applyLink() {
    if (locked) return;
    const href = editorLink(url.value);
    if (!href) { error.textContent = 'نشانی پیوند معتبر وارد کنید.'; url.setAttribute('aria-invalid','true'); url.focus(); return; }
    if (!restore()) return;
    if (localRange()?.collapsed) {
      const anchor = doc.createElement('a'); anchor.setAttribute('href',href); anchor.textContent = href;
      doc.execCommand('insertHTML',false,anchor.outerHTML);
    } else doc.execCommand('createLink',false,href);
    close(); emit();
  }
  apply.onclick = applyLink; cancel.onclick = () => { restore(); close(); };
  panel.onkeydown = e => {
    if (e.key === 'Escape') { e.preventDefault(); cancel.click(); }
    if (e.key === 'Enter' && e.target === url) { e.preventDefault(); applyLink(); }
  };
  const buttons = tools.map(([cmd,glyph,title,arg]) => {
    const button = add(toolbar,'button'); button.type = 'button'; button.dataset.command = cmd;
    button.textContent = glyph; button.title = title; button.setAttribute('aria-label',title);
    button.onmousedown = e => e.preventDefault();
    button.onclick = () => {
      if (locked) return;
      if (cmd === 'link') { openLink(); return; }
      if (restore()) { close(); doc.execCommand(cmd,false,arg); updatePressed(); emit(); }
    };
    return button;
  });
  const toggles = new Set(['bold','italic','underline','strikeThrough','insertOrderedList','insertUnorderedList']);
  function updatePressed() {
    buttons.forEach(button => {
      const cmd = button.dataset.command!;
      if (toggles.has(cmd)) button.setAttribute('aria-pressed',String(!!localRange() && doc.queryCommandState(cmd)));
    });
  }
  doc.addEventListener('selectionchange',updatePressed);
  updatePressed();
  area.onblur = () => { saved = localRange()?.cloneRange() ?? null; };
  area.onfocus = () => { saved = null; };
  label.onclick = () => area.focus(); area.oninput = emit;
  area.onclick = e => { if ((e.target as Element).closest('a')) e.preventDefault(); };
  area.onkeydown = e => {
    if (!locked && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openLink(); }
  };
  area.onpaste = e => {
    e.preventDefault(); const text = e.clipboardData?.getData('text/plain');
    if (!locked && text && localRange()) { doc.execCommand('insertText',false,text); emit(); }
  };
  area.ondrop = e => e.preventDefault();
  area.onbeforeinput = e => { if (locked || /paste|drop/i.test(e.inputType)) e.preventDefault(); };
  field.addEventListener('focusout', e => { if (!field.contains(e.relatedTarget as Node | null)) touched(); });
  return {
    configure(o: EditorOptions) {
      locked = !!(o.disabled || o.readOnly); if (locked || o.showToolbar === false) close();
      field.dir = o.dir ?? 'rtl'; label.textContent = o.label ? o.label + (o.required ? ' *' : '') : ''; label.hidden = !o.label;
      toolbar.hidden = o.showToolbar === false; footer.hidden = o.showCharacterCount === false;
      area.contentEditable = String(!locked); area.tabIndex = o.disabled ? -1 : 0;
      area.setAttribute('aria-readonly',String(!!o.readOnly)); area.setAttribute('aria-disabled',String(!!o.disabled));
      area.setAttribute('aria-required',String(!!o.required)); area.setAttribute('aria-label',o.label || o.ariaLabel || 'ویرایشگر متن');
      area.dataset.placeholder = o.placeholder ?? 'متن خود را بنویسید…'; area.setAttribute('aria-placeholder',area.dataset.placeholder);
      buttons.forEach(b => b.disabled = locked);
    },
    write(html: string) {
      if (html !== last) { close(); saved = null; writeEditorHtml(area,html); last = readEditorHtml(area); }
      count();
    },
    destroy() { doc.removeEventListener('selectionchange',updatePressed); field.remove(); },
  };
}
