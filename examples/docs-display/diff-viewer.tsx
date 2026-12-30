import {BaftDiffViewer} from '../../react';
import '../../styles/tokens.css';
import '../../styles/diff-viewer.css';

export function DiffViewerDemo() {
  return <div lang="fa" dir="rtl">
    <BaftDiffViewer label="تغییرات یادداشت سفارش" locale="fa"
      before={"تحویل در نوبت صبح\nهنگام رسیدن تماس بگیرید"} after={"تحویل در نوبت عصر\nهنگام رسیدن تماس بگیرید"}/>
  </div>;
}
