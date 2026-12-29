import {useEffect, useRef, useState} from 'react';
import {Button, SetupPrerequisiteDialog} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/pattern-dialog.css';

export function SetupPrerequisiteDialogDemo() {
  const [open, setOpen] = useState(false);
  const [nextStep, setNextStep] = useState<string>();
  const opener = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) {
      // Restore focus after the modal has been removed, not while the opener is inert.
      opener.current?.focus();
      opener.current = null;
    }
  }, [open]);

  return (
    <div lang="en" dir="ltr" data-example="setup-prerequisite-dialog">
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="setup-prerequisite-dialog"
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>
        Prepare order for shipping
      </Button>
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>
        {nextStep ? `Next step in this example: ${nextStep}.` : 'No shipping warehouse has been selected yet.'}
      </p>
      {open && <SetupPrerequisiteDialog locale="en"
        title="Choose a shipping warehouse first"
        detail="To prepare order 1042, choose the warehouse that will ship the packages."
        requiredStep="Choose shipping warehouse"
        onDismiss={() => setOpen(false)}
        onSetup={step => { setNextStep(step); setOpen(false); }}
      />}
    </div>
  );
}
