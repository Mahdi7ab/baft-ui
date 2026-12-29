import {useState} from 'react';
import {BaftPagination} from '../../react';
import '../../styles/tokens.css';
import '../../styles/controls-extra.css';

export function PaginationDemo() {
  const [value, setValue] = useState(5);
  return <div lang="fa" dir="rtl" data-example="pagination">
    <BaftPagination label="صفحهٔ نتایج" page={value} totalPages={20} onPageChange={setValue}/>

  </div>;
}
