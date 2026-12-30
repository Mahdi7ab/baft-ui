import React from 'react';
import {usePanelPosition} from './use-panel-position';
import {dismissNavGuide, focusNavGuide} from '../../shared/navigation/keyboard';
export interface GuideAction { id: string; label: string; description?: string; }
/** The host supplies the current (one-based) step and advances or ends the tour. */
export interface GuideStep { position: number; total: number; title: string; description: string; }
export interface SmartGuideAssistantProps {
  open?: boolean;
  title?: string;
  welcome?: string;
  message?: string;
  actions?: readonly GuideAction[];
  step?: GuideStep ;
  command?: string;
  voiceEnabled?: boolean;
  listening?: boolean;
  closeLabel?: string;
  nextLabel?: string;
  finishLabel?: string;
  commandLabel?: string;
  sendLabel?: string;
  voiceLabel?: string;
  onOpenChange?: (value: boolean) => void;
  onDismissWelcome?: () => void;
  onAction?: (value: GuideAction) => void;
  onNextStep?: () => void;
  onEndTour?: () => void;
  onCommandChange?: (value: string) => void;
  onSendCommand?: (value: string) => void;
  onVoiceToggle?: () => void;
}

export function SmartGuideAssistant({
  open = false,
  title = 'راهنما',
  welcome = '',
  message = '',
  actions = [],
  step = undefined,
  command = '',
  voiceEnabled = false,
  listening = false,
  closeLabel = 'بستن',
  nextLabel = 'مرحله بعد',
  finishLabel = 'پایان',
  commandLabel = 'فرمان دستیار',
  sendLabel = 'ارسال',
  voiceLabel = 'فرمان صوتی',
  onOpenChange,
  onDismissWelcome,
  onAction,
  onNextStep,
  onEndTour,
  onCommandChange,
  onSendCommand,
  onVoiceToggle,
}: SmartGuideAssistantProps) {
  const root = usePanelPosition<HTMLDivElement>();
  return (
    <div ref={root} className="ui-nav ui-nav-guide" onKeyDown={event => dismissNavGuide(event, event.currentTarget, open,
      onOpenChange ? () => onOpenChange(false) : undefined)}>
      <button type="button" disabled={!onOpenChange} aria-expanded={open} onClick={() => onOpenChange?.(!open)}>{title}</button>
      {!open && welcome && <aside className="ui-nav-panel"><p>{welcome}</p><button type="button" disabled={!onDismissWelcome} onClick={onDismissWelcome}>{closeLabel}</button></aside>}
      {open && <section className="ui-nav-panel ui-nav-stack" aria-label={title}>
        <header className="ui-nav-row"><strong>{title}</strong><button type="button" disabled={!onOpenChange} onClick={() => {
          focusNavGuide(root.current); onOpenChange?.(false);
        }}>{closeLabel}</button></header>
        {message && <p role="status">{message}</p>}
        {step ? <section aria-live="polite"><small>{step.position} / {step.total}</small><strong>{step.title}</strong><p>{step.description}</p>
          <div className="ui-nav-row">{step.position < step.total && <button type="button" disabled={!onNextStep} onClick={onNextStep}>{nextLabel}</button>}
            <button type="button" disabled={!onEndTour} onClick={onEndTour}>{finishLabel}</button></div></section> :
          actions.map(a => <button type="button" disabled={!onAction} key={a.id} onClick={() => onAction?.(a)}>{a.label}<small>{a.description}</small></button>)}
        <form className="ui-nav-row" onSubmit={e => { e.preventDefault(); if (command.trim()) onSendCommand?.(command.trim()); }}>
          <input readOnly={!onCommandChange} aria-label={commandLabel} placeholder={commandLabel} value={command} onChange={e => onCommandChange?.(e.target.value)} />
          {voiceEnabled && onVoiceToggle && <button type="button" aria-pressed={listening} onClick={onVoiceToggle}>{voiceLabel}</button>}
          <button type="submit" disabled={!command.trim() || !onSendCommand}>{sendLabel}</button>
        </form>
      </section>}
    </div>
  );
}

