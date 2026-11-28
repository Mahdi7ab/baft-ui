import {matchingOptions, type BaftFieldKey, type BaftFieldOption} from './options';

/** Keep the current option visible even when search hides it; submit only committed keys. */
export function lookupChoices<T extends BaftFieldOption>(options: readonly T[], key: BaftFieldKey | null, search: string) {
  const matches = matchingOptions(options,search);
  const selected = options.find(o => o.key === key);
  return {matches, choices: selected && !matches.includes(selected) ? [selected,...matches] : matches};
}
/** Internal native option values distinguish 0, "0", an empty string key and no selection. */
export function optionId(key: BaftFieldKey | null) { return key === null ? '' : `${typeof key}:${key}`; }
