import {useRef, useState} from 'react';
import {Button, CartMenu} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/navigation.css';

const products = [
  {id: 'box', name: 'Medium cardboard box', quantity: 2, unitPrice: 85_000},
  {id: 'tape', name: 'Packing tape', quantity: 1, unitPrice: 60_000},
];
const number = new Intl.NumberFormat('en');
const price = (value: number) => `${number.format(value)} tomans`;
const initialStatus = 'Open the cart to see the sample order items.';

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
    setStatus(`${product.name} was removed from the cart.`);
  }

  return (
    <div lang="en" dir="ltr">
      <div ref={menu}>
        <CartMenu title="Cart" emptyLabel="Your cart is empty" removeLabel="Remove" checkoutLabel="View cart"
          items={cart.map(product => ({...product, price: price(product.unitPrice)}))}
          total={`Cart total: ${price(total)}`}
          onRemove={remove}
          onCheckout={() => setStatus(`The sample cart total is ${price(total)}. No purchase was made.`)}
        />
      </div>
      <p role="status">{status}</p>
      <Button variant="secondary" onClick={() => {
        setCart(products);
        setStatus('The original items are back in the sample cart.');
      }}>Reset cart</Button>
    </div>
  );
}
