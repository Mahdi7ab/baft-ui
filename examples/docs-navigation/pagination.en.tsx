import {useState} from 'react';
import {BaftPagination} from '../../react';
import '../../styles/tokens.css';
import '../../styles/controls-extra.css';

export function PaginationDemo() {
  const [value, setValue] = useState(5);
  return <div lang="en" dir="ltr" data-example="pagination">
    <BaftPagination label="Results pages" locale="en" page={value} totalPages={20} onPageChange={setValue}/>

  </div>;
}
