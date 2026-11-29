import {normalizeText} from '../grid/core';
import {componentCatalog, type CatalogComponent} from './component-catalog';

function searchKey(text: string): string {
  // Ignore tatweel, vowel marks and separators, including Persian half-spaces.
  return normalizeText(text.normalize('NFKC')).replace(/[^\p{Letter}\p{Number}]|\u0640/gu, '');
}

const index = componentCatalog.map(component => ({
  component,
  // Names, identifiers and alternative names all resolve to the same catalog entry.
  keys: [component.nameFa, component.nameEn, component.id, component.reactExport, component.angularExport ?? '',
    ...component.aliases].map(searchKey),
}));

export function searchDocs(query: string): CatalogComponent[] {
  const term = searchKey(query);
  if (!term) return [];
  // Exact names before prefixes and substrings; ties retain catalog order.
  return index.flatMap(({component, keys}) => {
    const rank = keys.includes(term) ? 0 : keys.some(key => key.startsWith(term)) ? 1 :
      keys.some(key => key.includes(term)) ? 2 : -1;
    return rank < 0 ? [] : [{component, rank}];
  }).sort((a, b) => a.rank - b.rank).map(({component}) => component);
}
