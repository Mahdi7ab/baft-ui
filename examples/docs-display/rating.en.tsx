import {useState} from 'react';
import {BaftRating} from '../../react';
import '../../styles/tokens.css';
import '../../styles/rating.css';

export function RatingDemo() {
  const [value, setValue] = useState(4);
  return <div lang="en" dir="ltr" data-example="rating">
    <BaftRating label="Delivery rating" locale="en" value={value} onValueChange={setValue}/>
  </div>;
}
