import {z, type ZodType} from 'zod';

export type BaftAction<S extends ZodType = ZodType> = {
  description: string;
  inputSchema: S;
  execute: (input: z.output<S>) => unknown | Promise<unknown>;
};

/** Define a host action with an inferred, validated input. */
export function defineBaftAction<S extends ZodType>(action: BaftAction<S>): BaftAction<S> {
  return action;
}

// Each action retains its own schema at runtime and in the inferred registry.
type ActionMap = Record<string, BaftAction<any>>;
export type BaftActionPermission = (name: string, input: unknown) => boolean | Promise<boolean>;

/** The host must authorize every invocation, including any required user approval. */
export function createBaftActions<T extends ActionMap>(actions: T, authorize: BaftActionPermission) {
  return {
    definitions: actions,
    async run(name: string, input: unknown): Promise<{ok: true; output: unknown} | {ok: false; error: string}> {
      if (!Object.hasOwn(actions, name)) return {ok: false, error: 'Unknown action'};
      const action = actions[name];
      const parsed = action.inputSchema.safeParse(input);
      if (!parsed.success) return {ok: false, error: 'Invalid input'};
      try {
        if (!await authorize(name, parsed.data)) return {ok: false, error: 'Permission denied'};
        return {ok: true, output: await action.execute(parsed.data)};
      } catch {
        return {ok: false, error: 'Action failed'};
      }
    },
  };
}
