import {BaftImageCompare} from '../../react';
import '../../styles/tokens.css';
import '../../styles/image-compare.css';

// Use two images with the same framing and dimensions.
const before = {"src":"./assets/gallery-art/parcel-before.svg","alt":"بستهٔ باز","label":"قبل"};
const after = {"src":"./assets/gallery-art/parcel.svg","alt":"بستهٔ مهروموم‌شده","label":"بعد"};

export function ImageCompareDemo() {
  return <div lang="fa" dir="rtl" data-example="image-compare">
    <BaftImageCompare label="مقایسهٔ بسته‌بندی" locale="fa" before={before} after={after}/>
  </div>;
}
