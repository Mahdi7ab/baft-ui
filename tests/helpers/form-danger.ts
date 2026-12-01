import assert from 'node:assert/strict';

export function luminance(rgb: string) {
  const [r, g, b] = rgb.match(/\d+/g)!.map(Number).map(n => n / 255)
    .map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Exercise the actual adapter markup and styles. A legacy .dark ancestor must not
// leak through a nearer light scope, nor defeat an inherited consumer override.
export async function assertFormDangerScopes(evaluate: (expression: string) => Promise<any>) {
  const light = 'rgb(153, 27, 27)', dark = 'rgb(252, 165, 165)';
  for (const [outer, inner, override, expected] of [
    ['light', 'dark', '', dark], ['dark', 'light', '', light],
    ['dark', 'light', 'teal', 'rgb(0, 128, 128)'],
  ]) {
    const {inks, face} = await evaluate(`(() => {
      const scope = document.querySelector('#danger-scope');
      document.documentElement.classList.toggle('dark', '${outer}' === 'dark');
      document.body.dataset.theme = '${outer}';
      scope.dataset.theme = '${inner}';
      document.body.style.setProperty('--ui-control-danger', '${override}');
      const style = selector => getComputedStyle(scope.querySelector(selector));
      const inks = ['input', 'textarea', 'select'].map(tag => style(tag + '[aria-invalid="true"]').borderInlineStartColor)
        .concat(style('[role="alert"]').color, style('button[data-variant="danger"]').color);
      return {inks, face: style('button[data-variant="danger"]').backgroundColor};
    })()`);
    if (!override) {
      const [low, high] = [expected, face].map(luminance).sort((a, b) => a - b);
      assert.ok((high + 0.05) / (low + 0.05) >= 4.5, `${expected} on ${face}`);
    }
    assert.deepEqual(inks, Array(5).fill(expected), `${outer} > ${inner}, override: ${override || 'none'}`);
  }
  await evaluate(`document.documentElement.classList.remove('dark'); delete document.body.dataset.theme;
    document.body.style.removeProperty('--ui-control-danger'); delete document.querySelector('#danger-scope').dataset.theme`);
}
