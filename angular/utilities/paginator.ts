import { Subject } from 'rxjs';
import { baftPageRange } from '../../shared/utilities/format';

/** Opt-in value for the host's MatPaginatorIntl token; Baft does not import Angular Material. */
export function createBaftPaginatorIntl() {
  return {
    changes: new Subject<void>(),
    itemsPerPageLabel: 'تعداد در هر صفحه', firstPageLabel: 'صفحه اول', lastPageLabel: 'صفحه آخر',
    nextPageLabel: 'صفحه بعد', previousPageLabel: 'صفحه قبل', getRangeLabel: baftPageRange,
  };
}
