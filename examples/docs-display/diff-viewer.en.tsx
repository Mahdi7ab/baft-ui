import {BaftDiffViewer} from '../../react';
import '../../styles/tokens.css';
import '../../styles/diff-viewer.css';

export function DiffViewerDemo() {
  return <div lang="en" dir="ltr">
    <BaftDiffViewer label="Order note changes" locale="en"
      before={"Delivery in the morning\nCall on arrival"} after={"Delivery in the afternoon\nCall on arrival"}/>
  </div>;
}
