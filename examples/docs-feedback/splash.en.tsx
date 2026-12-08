import {useState} from 'react';
import {BaftSplash, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/shell.css';

const exampleStyles = `
  [data-demo="splash"] .bf-shell-splash { min-block-size: 7rem; }
  [data-demo="splash"] [data-panel] {
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
    background: var(--ui-surface); text-align: center;
  }
  [data-demo="splash"] .workspace {
    box-sizing: border-box; min-block-size: 7rem; display: grid; place-content: center;
    padding: var(--ui-space-3) var(--ui-space-4);
  }
`;

export function SplashDemo() {
  const [loading, setLoading] = useState(false);

  return (
    <div lang="en" dir="ltr" data-example="splash" data-demo="splash" data-state={loading ? 'loading' : 'ready'}>
      <style>{exampleStyles}</style>
      <Button variant="secondary" size="lg" data-action={loading ? 'hide' : 'show'}
        onClick={() => setLoading(value => !value)}>
        {loading ? 'Finish sample startup' : 'Show splash screen'}
      </Button>
      <div data-panel>
        {loading ? (
          // The library splash defaults to viewport height. Only this preview uses a shorter frame.
          <BaftSplash><strong>Baft Shipping Desk</strong><span>Loading warehouse settings…</span></BaftSplash>
        ) : (
          <div className="workspace">
            <strong>Baft Shipping Desk</strong>
            <span>Tehran warehouse · Afternoon shift</span>
          </div>
        )}
      </div>
      <p className="bf-support" role="status">{loading ? 'The shipping desk is starting.' : 'The shipping desk is ready.'}</p>
    </div>
  );
}
