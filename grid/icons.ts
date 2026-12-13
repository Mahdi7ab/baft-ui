import {baftMenuIcons} from '../shared/menu/icons';

export const gridIcons = {
  columns: baftMenuIcons.table,
  filter: 'M4 5h16l-6 7v5l-4 2v-7z',
  download: baftMenuIcons.download,
  previous: 'm15 6-6 6 6 6',
  next: 'm9 6 6 6-6 6',
  expand: 'M5 12h14M12 5v14',
  collapse: 'M5 12h14',
  asc: 'm6 15 6-6 6 6',
  desc: 'm6 9 6 6 6-6',
  sort: 'm8 9 4-4 4 4m-8 6 4 4 4-4',
} as const;
