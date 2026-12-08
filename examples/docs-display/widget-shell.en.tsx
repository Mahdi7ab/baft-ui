import {useState} from 'react';
import {Button, WidgetShell} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

const number = new Intl.NumberFormat('en-US');

export function WidgetShellDemo() {
  const [reads, setReads] = useState(0);

  return (
    <div lang="en" dir="ltr" data-example="widget-shell" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>
      <WidgetShell
        title="Afternoon pickup readiness at the central Tehran warehouse"
        subtitle="This sample report shows which parcels are ready and which still need checking before the courier arrives."
        actions={
          <Button variant="secondary" size="lg" style={{justifySelf: 'start'}} onClick={() => setReads(count => count + 1)}>
            Refresh sample report
          </Button>
        }
        footer={<p className="bf-support" role="status">Local refreshes: {number.format(reads)}</p>}
      >
        <p style={{margin: 0}}>3 parcels are ready for pickup and 2 still need their destination labels checked.</p>
      </WidgetShell>
    </div>
  );
}
