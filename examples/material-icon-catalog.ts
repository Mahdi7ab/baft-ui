import codepoints from '../styles/fonts/material-icons/MaterialIcons-Regular.codepoints?raw';

const popular = ['search', 'home', 'menu', 'close', 'add', 'edit', 'delete', 'check_circle',
  'settings', 'favorite', 'notifications', 'person', 'visibility', 'download', 'content_copy', 'help',
  'calendar_today', 'arrow_back', 'more_horiz', 'filter_list', 'info', 'warning', 'shopping_cart', 'folder'];

const upstreamNames = codepoints.trim().split(/\r?\n/).map(line => line.split(/\s+/)[0]);
const knownNames = new Set(upstreamNames);
export const iconNames = [...new Set([...popular.filter(name => knownNames.has(name)), ...upstreamNames])];

export function searchIconNames(query: string) {
  const term = query.trim().toLowerCase().replace(/[\s-]+/g, '_');
  if (!term) return iconNames;
  const matches = iconNames.filter(name => name.includes(term));
  const exact = matches.indexOf(term);
  return exact > 0 ? [term, ...matches.filter(name => name !== term)] : matches;
}
