import {tool} from 'ai';
import type {createBaftActions} from './actions';

/** Server-side tool definitions without execute handlers. Keep schemas free of secrets. */
export function baftHostTools(actions: ReturnType<typeof createBaftActions>) {
  return Object.fromEntries(Object.entries(actions.definitions).map(([name, action]) => [
    name, tool({description: action.description, inputSchema: action.inputSchema}),
  ]));
}
