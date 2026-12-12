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
const number = new Intl.NumberFormat('en');
const formatPrice = (value: number) => `${number.format(value)} tomans`;

export default function PriceTierExample() {
  const [showAll, setShowAll] = useState(false);

  return (
    <div lang="en" dir="ltr">
      <p>Sample price per pack of paper by order quantity</p>
      <PriceTierDisplay locale="en" tiers={tiers} unitName="pk." limit={showAll ? tiers.length : 2} formatPrice={formatPrice} />
      <Button variant="secondary" aria-pressed={showAll} onClick={() => setShowAll(visible => !visible)}>
        Show all tiers
      </Button>
    </div>
  );
}
