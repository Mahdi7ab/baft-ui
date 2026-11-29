import {useRef, useState} from 'react';
import {Button, CartMenu} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/navigation.css';

const products = [
  {id: 'box', name: 'جعبهٔ مقوایی متوسط', quantity: 2, unitPrice: 85_000},
  {id: 'tape', name: 'چسب بسته‌بندی', quantity: 1, unitPrice: 60_000},
];
const number = new Intl.NumberFormat('fa-IR');
const price = (value: number) => `${number.format(value)} تومان`;
const initialStatus = 'برای دیدن اقلام سفارش آزمایشی، سبد خرید را باز کنید.';

export function CartMenuDemo() {
  const [cart, setCart] = useState(products);
  const [status, setStatus] = useState(initialStatus);
  const menu = useRef<HTMLDivElement>(null);
  const total = cart.reduce((sum, product) => sum + product.unitPrice * product.quantity, 0);

  function remove(id: string) {
    const product = cart.find(item => item.id === id);
    if (!product) return;
    // Removing a row can remove the focused button; the disclosure remains available.
    menu.current?.querySelector('summary')?.focus();
    setCart(items => items.filter(item => item.id !== id));
    setStatus(`«${product.name}» از سبد حذف شد.`);
  }

  return (
    <div lang="fa" dir="rtl">
      <div ref={menu}>
        <CartMenu
          items={cart.map(product => ({...product, price: price(product.unitPrice)}))}
          total={`جمع سبد: ${price(total)}`}
          onRemove={remove}
          onCheckout={() => setStatus(`جمع سبد آزمایشی ${price(total)} است؛ خریدی ثبت نشد.`)}
        />
      </div>
      <p role="status">{status}</p>
      <Button variant="secondary" onClick={() => {
        setCart(products);
        setStatus('اقلام اولیه به سبد آزمایشی برگشتند.');
      }}>بازنشانی سبد</Button>
    </div>
  );
}
