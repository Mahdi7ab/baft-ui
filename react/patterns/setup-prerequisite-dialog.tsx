import React from 'react';
import { DialogFrame } from './dialog-frame';
import { feedbackLabels, type FeedbackLocale } from '../../shared/feedback/pattern-labels';
export interface SetupPrerequisiteDialogProps {
  title?: string; locale?: FeedbackLocale; detail: string; requiredStep: string;
  onDismiss: () => void; onSetup: (step: string) => void;
}
export function SetupPrerequisiteDialog({title, locale='fa', detail, requiredStep, onDismiss, onSetup}: SetupPrerequisiteDialogProps) {
  const l = feedbackLabels(locale);
  return <DialogFrame title={title || l.setupTitle} lang={locale} onDismiss={onDismiss}>
    <p>{detail}</p><footer><button type="button" onClick={onDismiss}>{l.later}</button>
      <button type="button" onClick={() => onSetup(requiredStep)}>{l.completeSetup}</button></footer>
  </DialogFrame>;
}
