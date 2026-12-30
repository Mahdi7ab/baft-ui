import {useState} from 'react';
import {BaftSearchInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/search-input.css';

const orders = ["سفارش ۱۰۴۲","سفارش ۱۰۴۳","سفارش ۱۰۴۸"];
export default function SearchInputExample() {
  const [query, setQuery] = useState('');
  const results = orders.filter(order => order.includes(query.trim()));
  return <div lang="fa" dir="rtl"><BaftSearchInput label="جست‌وجوی سفارش" locale="fa" placeholder="شماره سفارش" hint="برای پاک کردن جست‌وجو، کلید گریز را بزنید." value={query} onValueChange={setQuery}/>
    {results.length ? <ul>{results.map(order => <li key={order}><bdi>{order}</bdi></li>)}</ul> : <p role="status">سفارشی پیدا نشد.</p>}</div>;
}
