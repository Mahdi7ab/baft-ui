import React, {useMemo} from 'react';
import {diffLabels, textDiff} from '../shared/record-views/text-diff';
export type {BaftDiffKind, BaftDiffLine, BaftTextDiff} from '../shared/record-views/text-diff';

export interface BaftDiffViewerProps {before: string; after: string; label?: string; locale?: string; maxLines?: number}

export function BaftDiffViewer({before, after, label, locale = 'fa', maxLines}: BaftDiffViewerProps) {
  const diff = useMemo(() => textDiff(before, after, maxLines), [before, after, maxLines]), t = diffLabels(locale);
  return <section className="bf-diff-viewer" lang={locale} aria-label={label || t.title}>
    <header><strong>{label || t.title}</strong><span>{t.summary(diff.added, diff.removed)}</span></header>
    {diff.truncated && <p className="bf-diff-viewer__note">{t.truncated}</p>}
    {diff.coarse && <p className="bf-diff-viewer__note">{t.coarse}</p>}
    {diff.lines.length ? <div className="bf-diff-viewer__scroll" tabIndex={0} role="region" aria-label={t.table}>
      <table><caption className="bf-visually-hidden">{t.table}</caption><thead><tr>
        <th scope="col">{t.before}</th><th scope="col">{t.after}</th><th scope="col">{t.change}</th><th scope="col">{t.text}</th>
      </tr></thead><tbody>{diff.lines.map((line, index) => <tr key={index} data-kind={line.kind}>
        <td className="bf-diff-viewer__number" dir="ltr">{line.before}</td><td className="bf-diff-viewer__number" dir="ltr">{line.after}</td>
        <td className="bf-diff-viewer__kind"><span aria-hidden="true">{line.kind === 'added' ? '+' : line.kind === 'removed' ? '−' : '·'}</span>
          <span className="bf-visually-hidden">{t[line.kind]}</span></td>
        <td><code dir="auto">{line.text}</code></td>
      </tr>)}</tbody></table>
    </div> : <p className="bf-diff-viewer__note">{t.empty}</p>}
  </section>;
}
