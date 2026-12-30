import {useState} from 'react';
import {BaftRatingDistribution} from '../../react';
import '../../styles/tokens.css';
import '../../styles/rating-distribution.css';

export default function RatingDistributionExample() {
  const [rating, setRating] = useState<number | null>(null);
  return <div lang="fa" dir="rtl"><BaftRatingDistribution label="امتیازهای مشتریان" locale="fa" counts={[2, 4, 7, 18, 29]}
    selectable selectedRating={rating} onSelectedRatingChange={setRating}/></div>;
}
