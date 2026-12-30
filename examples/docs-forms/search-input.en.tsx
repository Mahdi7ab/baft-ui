import {useState} from 'react';
import {BaftSearchInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/search-input.css';

const orders = ["Order 1042","Order 1043","Order 1048"];
export default function SearchInputEnglishExample() {
  const [query, setQuery] = useState('');
  const results = orders.filter(order => order.includes(query.trim()));
  return <div lang="en" dir="ltr"><BaftSearchInput label="Search orders" locale="en" placeholder="Order number" hint="Press Escape to clear the search." value={query} onValueChange={setQuery}/>
    {results.length ? <ul>{results.map(order => <li key={order}><bdi>{order}</bdi></li>)}</ul> : <p role="status">No matching orders.</p>}</div>;
}
