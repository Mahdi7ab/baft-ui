import { MatPaginatorIntl } from '@angular/material/paginator';
import { baftPageRange } from '../../shared/utilities/format';
/** Opt-in provider: {provide: MatPaginatorIntl, useFactory: createBaftPaginatorIntl}. */
export function createBaftPaginatorIntl(): MatPaginatorIntl {
  return Object.assign(new MatPaginatorIntl(), {
    itemsPerPageLabel:'تعداد در هر صفحه', firstPageLabel:'صفحه اول', lastPageLabel:'صفحه آخر',
    nextPageLabel:'صفحه بعد', previousPageLabel:'صفحه قبل', getRangeLabel:baftPageRange,
  });
}
