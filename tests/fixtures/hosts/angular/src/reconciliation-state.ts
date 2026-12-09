export const reconciliationRows = [
  {id: 'REC-01', statement: '+125.00 USD', ledger: '+125.00 USD', needsReview: false},
  {id: 'REC-02', statement: '-42.50 USD', ledger: '-40.00 USD', needsReview: true},
  {id: 'REC-03', statement: '+9007199254740993.01 USD', ledger: '+9007199254740993.00 USD', needsReview: true},
] as const;

export type Decision = 'approve' | 'return';

type ReviewProgress = {readonly reviewed: readonly string[]};
type Submission = {readonly submission: {readonly decision: Decision; readonly reason: string}};

export type ReconciliationState = ReviewProgress & (
  | {readonly phase: 'review'}
  | {readonly phase: 'decision'}
  | ({readonly phase: 'pending'} & Submission)
  | ({readonly phase: 'complete'} & Submission)
);

export const initialReconciliation: ReconciliationState = {phase: 'review', reviewed: []};

const requiredIds = new Set<string>(reconciliationRows.filter(row => row.needsReview).map(row => row.id));

export function isUnreviewed(state: ReconciliationState, id: string): boolean {
  return requiredIds.has(id) && !state.reviewed.includes(id);
}

export function updateReview(state: ReconciliationState, id: string, checked: boolean): ReconciliationState {
  if (state.phase !== 'review' || !requiredIds.has(id) || state.reviewed.includes(id) === checked) return state;
  return {phase: 'review', reviewed: checked ? [...state.reviewed, id] : state.reviewed.filter(reviewedId => reviewedId !== id)};
}

export function enterDecision(state: ReconciliationState): ReconciliationState {
  if (state.phase !== 'review' || reconciliationRows.some(row => isUnreviewed(state, row.id))) return state;
  return {phase: 'decision', reviewed: state.reviewed};
}

export function backToReview(state: ReconciliationState): ReconciliationState {
  if (state.phase !== 'decision') return state;
  return {phase: 'review', reviewed: state.reviewed};
}

export function submitDecision(state: ReconciliationState, decision: Decision, reason: string): ReconciliationState {
  if (state.phase !== 'decision' || (decision !== 'approve' && decision !== 'return')) return state;
  const trimmed = reason.trim();
  if (trimmed.length < 1 || trimmed.length > 300) return state;
  return {phase: 'pending', reviewed: state.reviewed, submission: {decision, reason: trimmed}};
}

export function completeDecision(state: ReconciliationState): ReconciliationState {
  if (state.phase !== 'pending') return state;
  return {phase: 'complete', reviewed: state.reviewed, submission: state.submission};
}
