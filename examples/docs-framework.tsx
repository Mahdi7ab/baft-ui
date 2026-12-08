import {createContext, useContext, useState, type ReactNode} from 'react';
import {useDocsExampleEnglish} from './docs-example-language';
import {Select} from '../react/primitives';

const frameworks = ['React', 'Angular', 'Vue'] as const;
export type DocsFramework = (typeof frameworks)[number];
const storageKey = 'baft.docs.framework';

export function readDocsFramework(storage?: Pick<Storage, 'getItem'>): DocsFramework {
  try {
    const value = (storage ?? window.localStorage).getItem(storageKey);
    return frameworks.find(framework => framework === value) ?? 'React';
  } catch {
    return 'React';
  }
}

export function saveDocsFramework(framework: DocsFramework, storage?: Pick<Storage, 'setItem'>) {
  try { (storage ?? window.localStorage).setItem(storageKey, framework); }
  catch { /* The selected framework still applies for this visit. */ }
}

const DocsFrameworkContext = createContext<{
  framework: DocsFramework;
  selectFramework: (framework: DocsFramework) => void;
} | null>(null);

export function DocsFrameworkProvider({children}: {children: ReactNode}) {
  const [framework, setFramework] = useState(readDocsFramework);
  function selectFramework(next: DocsFramework) {
    setFramework(next);
    saveDocsFramework(next);
  }
  return <DocsFrameworkContext.Provider value={{framework, selectFramework}}>
    {children}
  </DocsFrameworkContext.Provider>;
}

export function useDocsFramework() {
  const preference = useContext(DocsFrameworkContext);
  if (!preference) throw new Error('DocsFrameworkProvider is required for docs examples');
  return preference;
}

export function DocsFrameworkSelect({label}: {label?: string} = {}) {
  const english = useDocsExampleEnglish();
  const {framework, selectFramework} = useDocsFramework();
  return <label className="ref-docs-framework-select">
    <span>{label ?? (english ? 'Code framework' : 'فریم‌ورک کد')}</span>
    <Select name="docs-framework" controlSize="lg" dir="ltr" value={framework} onChange={event => {
      const next = frameworks.find(value => value === event.currentTarget.value);
      if (next) selectFramework(next);
    }}>
      {frameworks.map(value => <option key={value} value={value} lang="en">{value}</option>)}
    </Select>
  </label>;
}
