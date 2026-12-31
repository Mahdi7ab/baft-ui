import {useState} from 'react';
import {BaftEmptyState} from '../../react';
import '../../styles/tokens.css';
import '../../styles/media.css';

export function EmptyStateDemo() {
  const [created, setCreated] = useState(false);
  return <div lang="en" dir="ltr" data-example="empty-state">
    {created ? <p role="status">Order created</p> : <BaftEmptyState title="No orders yet" description="Create an order to start tracking deliveries."
      primary={{label: 'Create order'}} onPrimaryAction={() => setCreated(true)}/>}
  </div>;
}
