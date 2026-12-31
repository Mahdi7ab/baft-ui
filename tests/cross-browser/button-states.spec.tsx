import {readFileSync} from 'node:fs';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {expect, test} from '@playwright/test';
import {Button} from '../../react/primitives';

test('disabled buttons keep their appearance when hovered', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  const variants = ['primary', 'secondary', 'ghost', 'danger'] as const;
  const markup = renderToStaticMarkup(<>{variants.map(variant => <section key={variant}>
    <Button variant={variant} disabled data-state="disabled">Disabled {variant}</Button>
    <Button variant={variant} aria-disabled="true" data-state="aria-disabled">Unavailable {variant}</Button>
    <Button variant={variant} data-state="enabled">Enabled {variant}</Button>
  </section>)}</>);
  await page.setContent('<!doctype html>' + markup);
  await page.addStyleTag({content: readFileSync('styles/tokens.css', 'utf8')});
  await page.addStyleTag({content: readFileSync('styles/react.css', 'utf8').replace(/^@import[^\n]*\n/, '')});
  const style = (button: ReturnType<typeof page.locator>) => button.evaluate(el => {
    const s = getComputedStyle(el);
    return [s.backgroundColor, s.color, s.borderTopColor, s.cursor];
  });
  for (const variant of variants) {
    for (const state of ['disabled', 'aria-disabled', 'enabled']) {
      const button = page.locator(`button[data-variant="${variant}"][data-state="${state}"]`);
      await page.mouse.move(0, 0);
      const before = await style(button);
      await button.hover();
      // Some engines do not match :hover on native disabled controls.
      if (state !== 'disabled') await expect.poll(() => button.evaluate(el => el.matches(':hover')), `${variant} ${state}`).toBe(true);
      if (state === 'enabled') expect(await style(button)).not.toEqual(before);
      else expect(await style(button)).toEqual(before);
    }
  }
});
