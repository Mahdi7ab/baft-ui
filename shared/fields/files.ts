export interface BaftFileLimits {
  maxFiles?: number;
  /** Combined size of all selected files, in bytes. */
  maxBytes?: number;
  /** Enforced MIME types (exact or e.g. image/*), independent of the picker hint. */
  allowedTypes?: readonly string[];
}
export function addFiles(current: readonly File[], incoming: readonly File[], limits: BaftFileLimits) {
  const files = [...current], errors: string[] = [];
  let bytes = files.reduce((n, f) => n + f.size, 0);
  for (const f of incoming) {
    const type = f.type.toLowerCase();
    let reason: string;
    if (files.some(p => p.name === f.name && p.size === f.size && p.lastModified === f.lastModified && p.type === f.type)) reason = 'قبلاً انتخاب شده است';
    else if (limits.allowedTypes && !limits.allowedTypes.some(pattern => {
      const p = pattern.trim().toLowerCase();
      return !!type && (p === type || (p.endsWith('/*') && type.startsWith(p.slice(0,-1))));
    })) reason = 'نوع فایل مجاز نیست';
    else if (files.length >= (limits.maxFiles ?? 10)) reason = 'تعداد فایل‌ها بیش از حد مجاز است';
    else if (bytes + f.size > (limits.maxBytes ?? 12 * 1024 ** 2)) reason = 'حجم کل بیش از حد مجاز است';
    else { files.push(f); bytes += f.size; continue; }
    errors.push(`${f.name}: ${reason}`);
  }
  return {files, errors};
}
