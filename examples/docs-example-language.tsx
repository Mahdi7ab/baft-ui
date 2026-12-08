import {createContext, useContext} from 'react';

export {exampleCode} from './example-code';
export const DocsExampleLanguageContext = createContext(false);
export function useDocsExampleEnglish() {
  return useContext(DocsExampleLanguageContext);
}
