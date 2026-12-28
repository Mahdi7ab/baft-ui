import {createAgent, type AgentAction} from '@ui-sdk/core/agent';

export type BaftAgentPermission = (step: AgentAction, context: {signal: AbortSignal}) => boolean | Promise<boolean>;

/** Create before rendering SDK-backed controls. Confirm-marked actions are denied by default. */
export function createBaftAgent(allow?: BaftAgentPermission) {
  return createAgent({allow: (step, context) => allow ? allow(step, context) : !step.confirm});
}

export type BaftAgent = ReturnType<typeof createBaftAgent>;
