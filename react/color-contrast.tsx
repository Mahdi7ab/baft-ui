import React from 'react';
import {colorContrastModel} from '../shared/color-contrast';

export interface BaftColorContrastProps {
  label: string; foreground: string; background: string; sample?: string; locale?: string; dir?: 'rtl' | 'ltr';
}

export function BaftColorContrast({label, foreground, background, sample = 'Aa', locale = 'fa', dir}: BaftColorContrastProps) {
  const m = colorContrastModel(foreground, background, locale);
  const status = (pass: boolean) => <><span aria-hidden="true">{pass ? '✓' : '×'}</span> {pass ? m.text.pass : m.text.fail}</>;
  return <figure className="bf-contrast" lang={locale} dir={dir}>
    <figcaption>{label}</figcaption>
    {!m.valid ? <p className="bf-contrast__message">{m.text.invalid}</p> : <>
      <div className="bf-contrast__sample" aria-hidden="true" style={{color: m.foreground, backgroundColor: m.background}}>{sample}</div>
      <p className="bf-contrast__ratio">{m.text.ratio} <strong><bdi>{m.displayRatio}:1</bdi></strong></p>
      <dl className="bf-contrast__colors">
        <div><dt>{m.text.foreground}</dt><dd><bdi>{m.foreground}</bdi></dd></div>
        <div><dt>{m.text.background}</dt><dd><bdi>{m.background}</bdi></dd></div>
      </dl>
      <table className="bf-contrast__table" aria-label={m.text.table}>
        <thead><tr><td></td><th scope="col" aria-label={m.text.aa}>AA</th><th scope="col" aria-label={m.text.aaa}>AAA</th></tr></thead>
        <tbody>{(['normal', 'large'] as const).map(size => <tr key={size}>
          <th scope="row">{m.text[size]}</th>
          <td data-pass={m[size].aa}>{status(m[size].aa)}</td><td data-pass={m[size].aaa}>{status(m[size].aaa)}</td>
        </tr>)}</tbody>
      </table>
    </>}
  </figure>;
}
