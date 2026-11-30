import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {palettes, normalizePalette} from '../examples/palettes';

const css = readFileSync(new URL('../styles/tokens.css', import.meta.url), 'utf8');
function luminance(hex: string) {
  const [r,g,b] = hex.match(/\w\w/g)!.map(byte => parseInt(byte,16)/255).map(v => v <= 0.04045 ? v/12.92 : ((v+0.055)/1.055)**2.4);
  return .2126*r + .7152*g + .0722*b;
}
test('every offered palette has legible primary and hover buttons in both modes', () => {
  for (const key of Object.keys(palettes)) {
    assert.equal(normalizePalette(key),key);
    for (const dark of [false,true]) {
      const selector = key === 'blue' ? (dark ? '.dark, [data-theme="dark"]' : ':root, [data-theme="light"]') : `[data-palette="${key}"]${dark ? ':is(.dark, [data-theme="dark"])' : ''}`;
      const block = css.split(`${selector} {`)[1].split('}')[0];
      const lum = (name:string) => luminance(block.match(new RegExp(`--ui-${name}: #(\\w{6});`))![1]);
      for (const background of ['primary','primary-hover']) {
        const values = [lum(background),lum('on-primary')].sort((a,b)=>a-b);
        assert.ok((values[1]+0.05)/(values[0]+0.05) >= 4.5,`${key}: ${background}`);
      }
    }
  }
  for (const bad of [null,'obsolete','constructor','__proto__']) assert.equal(normalizePalette(bad),'blue');
});
