import React from 'react';
import { DialogFrame } from './dialog-frame';
export interface SetupPrerequisiteDialogProps {
  title?: string; detail: string; requiredStep: string;
  onDismiss: () => void; onSetup: (step: string) => void;
}
export function SetupPrerequisiteDialog({title, detail, requiredStep, onDismiss, onSetup}: SetupPrerequisiteDialogProps) {
  return <DialogFrame title={title || 'مرحله راه‌اندازی تکمیل نشده است'} onDismiss={onDismiss}>
    <p>{detail}</p><footer><button type="button" onClick={onDismiss}>بعداً</button>
      <button type="button" onClick={() => onSetup(requiredStep)}>تکمیل راه‌اندازی</button></footer>
  </DialogFrame>;
}
