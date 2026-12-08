import {useEffect, useRef, useState} from 'react';
import {SmartGuideAssistant, type GuideAction, type GuideStep} from '../../react';
import {normalizeText} from '../../grid/core';
import '../../styles/tokens.css';
import '../../styles/navigation.css';

const actions: readonly GuideAction[] = [
  {id: 'delivery-tour', label: 'Dispatch planning guide', description: 'Review the three steps for scheduling delivery'},
  {id: 'track-order', label: 'Track order 1026', description: 'Show the latest recorded status'},
];

const steps: readonly GuideStep[] = [
  {position: 1, total: 3, title: 'Find the order', description: 'In the order list, search for 1024 and open the order for Aban Store.'},
  {position: 2, total: 3, title: 'Set the destination and delivery window', description: 'Select the West warehouse as the destination and coordinate a delivery window with the warehouse manager.'},
  {position: 3, total: 3, title: 'Review the dispatch plan', description: 'Check the destination and delivery window before saving. Once saved, the order appears in the ready-to-ship list.'},
];

const trackingMessage = 'Order 1026 is ready to ship to the West warehouse.';

const exampleStyles = `
  [data-example="smart-guide-assistant"] .ui-nav { max-inline-size: 26rem; }
  [data-example="smart-guide-assistant"] .ui-nav > .ui-nav-panel {
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;
    margin-block-start: var(--ui-space-2); box-shadow: none;
  }
  [data-example="smart-guide-assistant"] .ui-nav :is(button, input) { min-block-size: var(--ui-control-touch); }
  [data-example="smart-guide-assistant"] .ui-nav input { flex: 1 1 12rem; }
  [data-example="smart-guide-assistant"] .ui-nav-panel > button { text-align: start; }
`;

export function SmartGuideAssistantDemo() {
  const guide = useRef<HTMLDivElement>(null);
  const moveTourFocus = useRef(false);
  const [open, setOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [stepIndex, setStepIndex] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [command, setCommand] = useState('');

  useEffect(() => {
    if (!moveTourFocus.current) return;
    moveTourFocus.current = false;
    // Starting or ending the tour replaces the focused button. So does the final step.
    const selector = stepIndex === null ? '.ui-nav-panel > button' : '[aria-live="polite"] button';
    guide.current?.querySelector<HTMLButtonElement>(selector)?.focus();
  }, [stepIndex]);

  function focusTrigger() {
    guide.current?.querySelector<HTMLButtonElement>('button[aria-expanded]')?.focus();
  }

  function setGuideOpen(value: boolean) {
    if (value) setShowWelcome(false);
    else focusTrigger();
    setOpen(value);
  }

  function handleAction(action: GuideAction) {
    if (action.id === 'delivery-tour') {
      setMessage('');
      moveTourFocus.current = true;
      setStepIndex(0);
    } else {
      setMessage(trackingMessage);
    }
  }

  function nextStep() {
    if (stepIndex === null || stepIndex >= steps.length - 1) return;
    moveTourFocus.current = stepIndex === steps.length - 2;
    setStepIndex(stepIndex + 1);
  }

  function endTour() {
    setMessage(stepIndex === steps.length - 1 ? 'Dispatch planning tour completed.' : 'Tour stopped.');
    moveTourFocus.current = true;
    setStepIndex(null);
  }

  function sendCommand(value: string) {
    setMessage(['1026', 'status 1026'].includes(normalizeText(value)) ? trackingMessage :
      'This example does not support that command. Enter “status 1026” to track the order.');
    setCommand('');
    // Submitting with the button disables it when the field clears.
    guide.current?.querySelector<HTMLInputElement>('form input')?.focus();
  }

  return (
    <div lang="en" dir="ltr" data-example="smart-guide-assistant">
      <style>{exampleStyles}</style>
      <p>Review the dispatch steps or check an order’s status. Try “status 1026” with the sample data. Nothing is sent to a server.</p>
      <div ref={guide}>
        <SmartGuideAssistant sendLabel="Send" voiceLabel="Voice command" title="Shipping guide" open={open} message={message} actions={actions}
          welcome={showWelcome ? 'Open the shipping guide to plan dispatch or track order 1026.' : ''}
          step={stepIndex === null ? undefined : steps[stepIndex]} command={command} commandLabel="Assistant command"
          closeLabel="Close" nextLabel="Next step" finishLabel={stepIndex === steps.length - 1 ? 'Finish tour' : 'Exit tour'}
          onOpenChange={setGuideOpen} onDismissWelcome={() => { focusTrigger(); setShowWelcome(false); }}
          onAction={handleAction} onNextStep={nextStep} onEndTour={endTour}
          onCommandChange={setCommand} onSendCommand={sendCommand} />
      </div>
    </div>
  );
}
