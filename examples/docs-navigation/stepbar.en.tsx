import {useState} from 'react';
import {BaftStepbar, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/presentation.css';

const shipmentSteps = [
  {label: 'Packing', description: 'Three packs of paper are ready, each labeled for order 1042.'},
  {label: 'Arrange courier pickup', description: 'The courier will pick up the packages at the Tehran warehouse between 14:00 and 16:00.'},
  {label: 'Review', description: 'Check the packages and pickup time. Confirming in this example does not book a courier.'},
];

export function StepbarDemo() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const steps = shipmentSteps.map(({label}, index) => ({label, completed: index < completedCount}));
  const currentStep = shipmentSteps[selectedIndex];
  const isLast = selectedIndex === steps.length - 1;
  const done = completedCount === steps.length;

  function confirmStep() {
    if (done) {
      setSelectedIndex(0);
      setCompletedCount(0);
      return;
    }

    setCompletedCount(count => Math.max(count, selectedIndex + 1));
    if (!isLast) setSelectedIndex(selectedIndex + 1);
  }

  return (
    <div lang="en" dir="ltr" data-example="stepbar">
      <p>Confirm each step to unlock the next one and plan dispatch for order 1042.</p>
      <BaftStepbar label="Dispatch planning steps" steps={steps} linear
        selectedIndex={selectedIndex} onSelectedIndexChange={setSelectedIndex} />
      <p role="status">
        Current step: {currentStep.label}{done ? '. Sample dispatch planning is complete.' : '.'}
      </p>
      <p>{currentStep.description}</p>
      <Button type="button" onClick={confirmStep}>
        {done ? 'Start over' : isLast ? 'Final confirmation' : 'Confirm and continue'}
      </Button>
    </div>
  );
}
