import {useState} from 'react';
import {BaftRatingDistribution} from '../../react';
import '../../styles/tokens.css';
import '../../styles/rating-distribution.css';

export default function RatingDistributionEnglishExample() {
  const [rating, setRating] = useState<number | null>(null);
  return <div lang="en" dir="ltr"><BaftRatingDistribution label="Customer ratings" locale="en" counts={[2, 4, 7, 18, 29]}
    selectable selectedRating={rating} onSelectedRatingChange={setRating}/></div>;
}
