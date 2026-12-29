import {editTable, insertTable, selectedCell, tableActions} from './table';
import {editorImage, imageToken, imagePreviews} from './images';
import {editorLink, readEditorHtml, writeEditorHtml} from './html';
import {toolbarKeyboard} from './toolbar-keyboard';

import {BAFT_TEXT_EDITOR_DEFAULT_TOOLBAR, commandFor, defaultLabels, icons, type BaftTextEditorAction, type BaftTextEditorLabels} from './toolbar';

export interface EditorOptions {
  allowRemoteImages?: boolean;
  toolbar?: readonly BaftTextEditorAction[]; labels?: Partial<BaftTextEditorLabels>;
  label?: string; ariaLabel?: string; placeholder?: string; dir?: 'rtl' | 'ltr';
  readOnly?: boolean; disabled?: boolean; required?: boolean; showToolbar?: boolean; showCharacterCount?: boolean;
}
/** The native editing host owns its descendants: never reconcile them on input or IME updates. */
export function mountEditor(host: HTMLElement, change: (html: string) => void, touched: () => void) {
  const doc = host.ownerDocument;
  function add<K extends keyof HTMLElementTagNameMap>(parent: HTMLElement, tag: K, cls?: string) {
    const el = doc.createElement(tag); parent.append(el); if (cls) el.className = cls; return el;
  }
  const field = add(host,'div','bf-editor'), label = add(field,'div','bf-editor-label');
  const shell = add(field,'div','bf-editor-shell'), toolbar = add(shell,'div','bf-editor-tools');
  toolbar.setAttribute('role','toolbar'); toolbar.setAttribute('aria-label','ابزارهای ویرایش متن');
  const tableTools = add(shell,'div','bf-editor-table-tools'); tableTools.setAttribute('role','toolbar'); tableTools.hidden = true;
  const syncToolbar = toolbarKeyboard(toolbar), syncTableTools = toolbarKeyboard(tableTools);
  const panel = add(shell,'div','bf-editor-link'), urlLabel = add(panel,'label');
  const urlCaption = add(urlLabel,'span'); const url = add(urlLabel,'input'); url.dir = 'ltr'; url.type = 'url';
  const altLabel = add(panel,'label'), altCaption = add(altLabel,'span'), alt = add(altLabel,'input');
  const apply = add(panel,'button'), cancel = add(panel,'button'), error = add(panel,'small');
  apply.type = cancel.type = 'button'; apply.textContent = 'اعمال'; cancel.textContent = 'انصراف';
  error.setAttribute('role','alert'); panel.hidden = true;
  const area = add(shell,'div','bf-editor-content'), footer = add(shell,'div','bf-editor-footer');
  area.setAttribute('role','textbox'); area.setAttribute('aria-multiline','true');
  const previews = imagePreviews(area);
  let remote = false, resource: 'link' | 'image' = 'link';
  let messages = defaultLabels;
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
  function count() { footer.textContent = `${Array.from(area.innerText || '').length} ${messages.characters}`; }
  function emit() {
    if (locked) return;
    previews(remote); const html = readEditorHtml(area); count(); if (html !== last) { last = html; change(html); }
  }
  function close() { panel.hidden = true; error.textContent = ''; url.removeAttribute('aria-invalid'); }
  function openResource(kind: 'link' | 'image') {
    if (locked || !restore()) return;
    saved = localRange()?.cloneRange() ?? null;
    close(); resource = kind; altLabel.hidden = kind !== 'image'; alt.value = '';
    panel.hidden = false; url.value = ''; url.focus();
  }
  function applyResource() {
    if (locked || panel.hidden) return;
    const href = resource === 'image' ? editorImage(url.value) : editorLink(url.value);
    if (!href) { error.textContent = messages.invalidUrl; url.setAttribute('aria-invalid','true'); url.focus(); return; }
    if (!restore()) return;
    if (resource === 'image') {
      const token = imageToken(doc,href,alt.value.trim());
      doc.execCommand('insertHTML',false,token.outerHTML);
    } else if (localRange()?.collapsed) {
      const anchor = doc.createElement('a'); anchor.setAttribute('href',href); anchor.textContent = href;
      doc.execCommand('insertHTML',false,anchor.outerHTML);
    } else doc.execCommand('createLink',false,href);
    close(); emit();
  }
  apply.onclick = applyResource; cancel.onclick = () => { restore(); close(); };
  panel.onkeydown = e => {
    if (e.key === 'Escape') { e.preventDefault(); cancel.click(); }
    if (e.key === 'Enter' && (e.target === url || e.target === alt)) { e.preventDefault(); applyResource(); }
  };
  const buttons = new Map(BAFT_TEXT_EDITOR_DEFAULT_TOOLBAR.map(action => {
    const [cmd,arg] = commandFor(action);
    const button = add(toolbar,'button'); button.type = 'button'; button.dataset.command = cmd;
    button.dataset.action = action;
    const svg = doc.createElementNS('http://www.w3.org/2000/svg','svg');
    const path = doc.createElementNS(svg.namespaceURI,'path'); path.setAttribute('d',icons[action]);
    svg.setAttribute('viewBox','0 0 24 24'); svg.setAttribute('aria-hidden','true'); svg.append(path); button.append(svg);
    button.onmousedown = e => e.preventDefault();
    button.onclick = () => {
      if (locked) return;
      const keepFocus = doc.activeElement === button;
      if (cmd === 'link' || cmd === 'image') { openResource(cmd); return; }
      if (cmd === 'table') {
        if (restore() && !selectedCell(area,localRange())) { close(); insertTable(area); updatePressed(); emit(); }
        return;
      }
      if (restore()) {
        close(); doc.execCommand(cmd,false,arg); updatePressed(); emit();
        if (keepFocus && !button.disabled && !toolbar.hidden) button.focus();
      }
    };
    return [action,button] as const;
  }));
  const tableButtons = tableActions.map(action => {
    const button = add(tableTools,'button'); button.type = 'button'; button.dataset.action = action;
    button.onmousedown = e => e.preventDefault();
    button.onclick = () => {
      const keepFocus = doc.activeElement === button;
      if (locked || tableTools.hidden || !restore()) return;
      const cell = selectedCell(area,localRange()); if (!cell) return;
      editTable(cell,action); updatePressed(); emit();
      if (keepFocus && !button.disabled && !tableTools.hidden) button.focus();
    };
    return {action,button};
  });
  const toggles = new Set(['bold','italic','underline','strikeThrough','insertOrderedList','insertUnorderedList']);
  function updatePressed() {
    const cell = selectedCell(area,localRange() ?? (field.contains(doc.activeElement) ? saved : null));
    const tableButton = buttons.get('table')!;
    tableButton.disabled = locked || !!cell;
    tableTools.hidden = !cell || toolbar.hidden || !toolbar.contains(tableButton);
    buttons.forEach(button => {
      const cmd = button.dataset.command!;
      if (toggles.has(cmd)) button.setAttribute('aria-pressed',String(!!localRange() && doc.queryCommandState(cmd)));
    });
    syncToolbar(); syncTableTools();
  }
  doc.addEventListener('selectionchange',updatePressed);
  updatePressed();
  area.onblur = () => { saved = localRange()?.cloneRange() ?? null; };
  area.onfocus = () => { saved = null; };
  label.onclick = () => area.focus(); area.oninput = emit;
  area.onclick = e => { if ((e.target as Element).closest('a')) e.preventDefault(); };
  area.onkeydown = e => {
    if (!locked && !toolbar.hidden && toolbar.contains(buttons.get('link')!) && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openResource('link'); }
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
      remote = o.allowRemoteImages === true; previews(remote);
      messages = {...defaultLabels,...o.labels};
      toolbar.setAttribute('aria-label',messages.toolbar); label.title = o.required ? messages.required : '';
      altCaption.textContent = messages.imageAlt;
      urlCaption.textContent = messages.url; apply.textContent = messages.apply; cancel.textContent = messages.cancel;
      if (error.textContent) error.textContent = messages.invalidUrl;
      const actions = [...new Set(o.toolbar ?? BAFT_TEXT_EDITOR_DEFAULT_TOOLBAR)].filter(key => buttons.has(key));
      toolbar.hidden = o.showToolbar === false || !actions.length;
      const visible = actions.map(action => buttons.get(action)!);
      const focusedTool = toolbar.contains(doc.activeElement) ? doc.activeElement as HTMLButtonElement : null;
      const reorder = visible.length !== toolbar.children.length || visible.some((b,i) => toolbar.children[i] !== b);
      if (reorder) toolbar.replaceChildren(...visible);
      if (!actions.includes(resource)) close();
      buttons.forEach((button,key) => {
        button.disabled = locked; button.title = messages[key]; button.setAttribute('aria-label',messages[key]);
      });
      tableTools.setAttribute('aria-label',messages.table);
      for (const {action,button} of tableButtons) { button.disabled = locked; button.textContent = messages[action]; }
      updatePressed(); count();
      if (focusedTool && (reorder || toolbar.hidden || locked)) {
        const next = !toolbar.hidden && !locked ? (visible.includes(focusedTool) ? focusedTool : visible.find(b => !b.disabled)) : null;
        if (next && !next.disabled) next.focus(); else if (!o.disabled) area.focus();
      }
    },
    write(html: string) {
      if (html !== last) { close(); saved = null; writeEditorHtml(area,html); last = readEditorHtml(area); previews(remote); }
      updatePressed(); count();
    },
    destroy() { previews(false); doc.removeEventListener('selectionchange',updatePressed); field.remove(); },
  };
}
