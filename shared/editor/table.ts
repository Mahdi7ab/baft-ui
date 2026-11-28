export const tableActions = ['addRow','addColumn','deleteRow','deleteColumn','deleteTable'] as const;
export type TableAction = typeof tableActions[number];

export function selectedCell(area: HTMLElement, range: Range | null) {
  const node = range?.commonAncestorContainer;
  const cell = (node?.nodeType === 1 ? node as Element : node?.parentElement)?.closest<HTMLTableCellElement>('td,th');
  return cell && area.contains(cell) ? cell : null;
}
function caret(node: HTMLElement) {
  const sel = node.ownerDocument.getSelection(), range = node.ownerDocument.createRange();
  range.selectNodeContents(node); range.collapse(true); sel?.removeAllRanges(); sel?.addRange(range);
}
function emptyCell(row: HTMLTableRowElement, tag: 'td' | 'th', at = row.cells.length) {
  const doc = row.ownerDocument, cell = doc.createElement(tag);
  cell.append(doc.createElement('br')); row.insertBefore(cell,row.cells[at] ?? null);
}
export function insertTable(area: HTMLElement) {
  const doc = area.ownerDocument, table = doc.createElement('table'), body = table.createTBody();
  // Insert only a constructed table, never serialized user input.
  for (let r=0; r<3; r++) {
    const row = body.insertRow(); for (let c=0; c<3; c++) emptyCell(row,r===0 ? 'th' : 'td');
  }
  table.dataset.bfNewTable = '';
  doc.execCommand('insertHTML',false,table.outerHTML);
  const inserted = area.querySelector<HTMLTableElement>('table[data-bf-new-table]');
  if (inserted) { delete inserted.dataset.bfNewTable; caret(inserted.rows[0].cells[0]); }
}
export function editTable(cell: HTMLTableCellElement, action: TableAction) {
  const row = cell.parentElement as HTMLTableRowElement, table = cell.closest('table');
  if (!table || row.tagName !== 'TR') return;
  const r = row.rowIndex, c = cell.cellIndex, rows = Array.from(table.rows);
  if (action === 'deleteTable' || (action === 'deleteRow' && rows.length===1) ||
      (action === 'deleteColumn' && rows.every(row => row.cells.length <= 1))) {
    const range = table.ownerDocument.createRange(), sel = table.ownerDocument.getSelection();
    range.setStartBefore(table); range.collapse(true); table.remove(); sel?.removeAllRanges(); sel?.addRange(range); return;
  }
  let target: HTMLElement | undefined;
  switch (action) {
    case 'addRow': {
      const newRow = table.ownerDocument.createElement('tr'); row.after(newRow);
      // Adding below an imported thead starts the new body row in tbody.
      if (row.parentElement?.tagName === 'THEAD' && !newRow.nextElementSibling) {
        const body = table.tBodies[0] ?? table.createTBody(); body.prepend(newRow);
      }
      for (let i=0; i<row.cells.length; i++) emptyCell(newRow,'td'); target = newRow.cells[c]; break;
    }
    case 'addColumn':
      for (const item of rows) emptyCell(item,item.cells[Math.min(c,item.cells.length-1)]?.tagName === 'TH' ? 'th' : 'td',Math.min(c+1,item.cells.length));
      target = row.cells[c+1]; break;
    case 'deleteRow': row.remove(); target = table.rows[Math.min(r,table.rows.length-1)]?.cells[c]; break;
    case 'deleteColumn':
      for (const item of rows) { item.cells[c]?.remove(); if (!item.cells.length) item.remove(); }
      target = row.cells[Math.min(c,row.cells.length-1)]; break;
  }
  const next = target ?? table.rows[0]?.cells[0]; if (next) caret(next);
}
