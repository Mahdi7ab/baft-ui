import {z} from 'zod';

export const baftQuerySchema = z.object({
  text: z.string().optional(), within: z.string().optional(), kind: z.string().optional(),
  closed: z.boolean().optional(), from: z.number().int().nonnegative().optional(),
});
export const baftActSchema = z.object({
  steps: z.array(z.object({ref: z.string(), action: z.string(), args: z.array(z.unknown()).optional()})).min(1).max(30),
});
