import type {Component} from 'vue';
import {exampleCode} from '../example-code';

type Demo = {component: Component; code: string};

/** Each locale gets its own component definitions and fresh setup state when mounted. */
export function bilingualDemos<Id extends string>(makeDemos: (english: boolean) => Record<Id, Demo>) {
  const persian = makeDemos(false);
  const english = makeDemos(true);
  const entries = (Object.keys(persian) as Id[]).map(id => [id, {...persian[id], english: english[id]}]);
  return Object.fromEntries(entries) as Record<Id, Demo & {english: Demo}>;
}

export function demoLocale(english: boolean, translations: Readonly<Record<string, string>>) {
  return {
    lang: english ? 'en' as const : 'fa' as const,
    dir: english ? 'ltr' as const : 'rtl' as const,
    t: (text: string) => english ? exampleCode(text, translations) : text,
  };
}
