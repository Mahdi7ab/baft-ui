import {BaftCard} from '../../react';
import '../../styles/tokens.css';
import '../../styles/presentation.css';

export function CardDemo() {
  return (
    <div lang="en" dir="ltr" data-example="card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>
      <BaftCard cardTitle="Delivery instructions for order 1042 at Aban headquarters">
        <p style={{margin: 0}}>
          Use the Beheshti Street loading entrance and deliver three packages of paper to the ground-floor procurement desk.
          If the entrance is closed, call the recipient for an alternate route before leaving.
        </p>
      </BaftCard>
    </div>
  );
}
