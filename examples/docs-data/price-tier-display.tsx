import {useState} from 'react';
import {Button, PriceTierDisplay, type PriceTier} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/pattern-price-tier.css';

const tiers: readonly PriceTier[] = [
  {minQuantity: 1, unitPrice: 120_000},
  {minQuantity: 10, unitPrice: 110_000},
  {minQuantity: 50, unitPrice: 98_000},
];
const number = new Intl.NumberFormat('fa-IR');
const formatPrice = (value: number) => `${number.format(value)} تومان`;

export default function PriceTierExample() {
  const [showAll, setShowAll] = useState(false);

  return (
    <div lang="fa" dir="rtl">
      <p>قیمت نمونهٔ هر بسته کاغذ، بر اساس تعداد سفارش</p>
      <PriceTierDisplay tiers={tiers} unitName="بسته" limit={showAll ? tiers.length : 2} formatPrice={formatPrice} />
      <Button variant="secondary" aria-pressed={showAll} onClick={() => setShowAll(visible => !visible)}>
        نمایش همهٔ پله‌ها
      </Button>
    </div>
  );
}
