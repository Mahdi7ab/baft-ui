import {useEffect, useState} from 'react';
import {BaftThemeToggle, type BaftThemeMode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/theme-toggle.css';

export function ThemeToggleDemo() {
  const [mode, setMode] = useState<BaftThemeMode>('system');
  const [systemDark, setSystemDark] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => setSystemDark(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
  const theme = mode === 'system' ? (systemDark ? 'dark' : 'light') : mode;
  return <div dir="ltr" lang="en" data-theme={theme} className="ref-theme-sample">
    <BaftThemeToggle label="Theme" labels={{light: 'Light', dark: 'Dark', system: 'System'}} value={mode} onValueChange={setMode} />
    <p>This choice applies only to this example.</p>
  </div>;
}
