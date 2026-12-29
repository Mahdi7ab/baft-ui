import {fieldMessages, type BaftOptionFieldLocale} from './messages';

export interface BaftFileLimits {
  maxFiles?: number;
  /** Combined size of all selected files, in bytes. */
  maxBytes?: number;
  /** Enforced MIME types (exact or e.g. image/*), independent of the picker hint. */
  allowedTypes?: readonly string[];
}

/** Keep rejection reasons localizable without retaining the rejected File objects. */
export interface FileIssue {
  name: string;
  reason: keyof (typeof fieldMessages)[BaftOptionFieldLocale]['fileErrors'];
}

export const filePickerIconPath = 'M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4';

/** Leave non-file drags to the host page. File drops are handled by the picker. */
export function acceptFileDrag(event: Pick<DragEvent, 'type' | 'dataTransfer' | 'preventDefault'>, disabled: boolean) {
  const transfer = event.dataTransfer;
  if (!transfer || (!Array.from(transfer.types).includes('Files') && !transfer.files.length)) return false;
  event.preventDefault();
  if (event.type === 'dragover') transfer.dropEffect = disabled ? 'none' : 'copy';
  return true;
}

export function leavesFilePicker(event: {currentTarget: EventTarget | null; relatedTarget: EventTarget | null}) {
  return !(event.currentTarget instanceof Node && event.relatedTarget instanceof Node &&
    event.currentTarget.contains(event.relatedTarget));
}

export function selectFiles(current: readonly File[], incoming: readonly File[], limits: BaftFileLimits) {
  const files = [...current], issues: FileIssue[] = [];
  let bytes = files.reduce((n, f) => n + f.size, 0);
  for (const f of incoming) {
    const type = f.type.toLowerCase();
    let reason: FileIssue['reason'];
    if (files.some(p => p.name === f.name && p.size === f.size && p.lastModified === f.lastModified && p.type === f.type)) reason = 'duplicate';
    else if (limits.allowedTypes && !limits.allowedTypes.some(pattern => {
      const p = pattern.trim().toLowerCase();
      return !!type && (p === type || (p.endsWith('/*') && type.startsWith(p.slice(0,-1))));
    })) reason = 'type';
    else if (files.length >= (limits.maxFiles ?? 10)) reason = 'count';
    else if (bytes + f.size > (limits.maxBytes ?? 12 * 1024 ** 2)) reason = 'size';
    else { files.push(f); bytes += f.size; continue; }
    issues.push({name: f.name, reason});
  }
  return {files, issues};
}

function fileErrors(issues: readonly FileIssue[], locale: BaftOptionFieldLocale) {
  const messages = fieldMessages[locale].fileErrors;
  return issues.map(({name, reason}) => `${name}: ${messages[reason]}`);
}

export function fileStatus(issues: readonly FileIssue[], locale: BaftOptionFieldLocale) {
  return fileErrors(issues, locale).join(fieldMessages[locale].separator);
}

/** Preserve the string-array API for callers that don't need to re-render errors. */
export function addFiles(current: readonly File[], incoming: readonly File[], limits: BaftFileLimits, locale: BaftOptionFieldLocale = 'fa') {
  const {files, issues} = selectFiles(current, incoming, limits);
  return {files, errors: fileErrors(issues, locale)};
}
