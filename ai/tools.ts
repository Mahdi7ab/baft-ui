import {agentTools} from '@ui-sdk/core/agent';
import {tool} from 'ai';
import {z} from 'zod';
import {baftActSchema, baftQuerySchema} from './schema';

const description = (name: string) => agentTools.find(tool => tool.name === name)!.description;

/** Tools have no server execute handler. The browser owns execution and approval. */
export function baftAgentTools() {
  return {
    snapshot: tool({description: description('snapshot'), inputSchema: z.object({})}),
    query: tool({description: description('query'), inputSchema: baftQuerySchema}),
    act: tool({description: description('act'), inputSchema: baftActSchema}),
  };
}
