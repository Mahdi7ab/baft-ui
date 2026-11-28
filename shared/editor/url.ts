export function editorLink(value: string): string | null {
  const url = value.trim();
  if (!url || /[\s\u0000-\u001f\u007f-\u009f\\]/u.test(url) || /%(?![\da-f]{2})/i.test(url)) return null;
  if (/^\/(?!\/)|^#|^(mailto|tel):[^/?#]/i.test(url)) return url;
  if (!/^https?:\/\/[^/?#]+(?:[/?#]|$)/i.test(url)) return null;
  try { return new URL(url).hostname ? url : null; } catch { return null; }
}
