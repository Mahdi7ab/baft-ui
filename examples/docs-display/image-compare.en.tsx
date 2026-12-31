import {BaftImageCompare} from '../../react';
import '../../styles/tokens.css';
import '../../styles/image-compare.css';

// Use two images with the same framing and dimensions.
const before = {"src":"./assets/gallery-art/parcel-before.svg","alt":"Open parcel","label":"Before"};
const after = {"src":"./assets/gallery-art/parcel.svg","alt":"Sealed parcel","label":"After"};

export function ImageCompareDemo() {
  return <div lang="en" dir="ltr" data-example="image-compare">
    <BaftImageCompare label="Packaging comparison" locale="en" before={before} after={after}/>
  </div>;
}
