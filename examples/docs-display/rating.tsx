import {useState} from 'react';
import {BaftRating} from '../../react';
import '../../styles/tokens.css';
import '../../styles/rating.css';

export function RatingDemo() {
  const [value, setValue] = useState(4);
  return <div lang="fa" dir="rtl" data-example="rating">
    <BaftRating label="امتیاز تحویل" value={value} onValueChange={setValue}/>
  </div>;
}
