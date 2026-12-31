import {defineComponent, h, type PropType} from 'vue';
import {colorContrastModel} from '../shared/color-contrast';

export const BaftColorContrast = defineComponent({name: 'BaftColorContrast',
  props: {label: {type: String, required: true}, foreground: {type: String, required: true},
    background: {type: String, required: true}, sample: {type: String, default: 'Aa'},
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = colorContrastModel(p.foreground, p.background, p.locale);
    const status = (pass: boolean) => [h('span', {'aria-hidden': 'true'}, pass ? '✓' : '×'), ' ' + (pass ? m.text.pass : m.text.fail)];
    return h('figure', {class: 'bf-contrast', lang: p.locale, dir: p.dir}, [
      h('figcaption', p.label),
      !m.valid ? h('p', {class: 'bf-contrast__message'}, m.text.invalid) : [
        h('div', {class: 'bf-contrast__sample', 'aria-hidden': 'true', style: {color: m.foreground, backgroundColor: m.background}}, p.sample),
        h('p', {class: 'bf-contrast__ratio'}, [m.text.ratio, ' ', h('strong', [h('bdi', m.displayRatio + ':1')])]),
        h('dl', {class: 'bf-contrast__colors'}, [
          h('div', [h('dt', m.text.foreground), h('dd', [h('bdi', m.foreground)])]),
          h('div', [h('dt', m.text.background), h('dd', [h('bdi', m.background)])]),
        ]),
        h('table', {class: 'bf-contrast__table', 'aria-label': m.text.table}, [
          h('thead', [h('tr', [h('td'), h('th', {scope: 'col', 'aria-label': m.text.aa}, 'AA'), h('th', {scope: 'col', 'aria-label': m.text.aaa}, 'AAA')])]),
          h('tbody', (['normal', 'large'] as const).map(size => h('tr', {key: size}, [
            h('th', {scope: 'row'}, m.text[size]), h('td', {'data-pass': m[size].aa}, status(m[size].aa)),
            h('td', {'data-pass': m[size].aaa}, status(m[size].aaa)),
          ]))),
        ]),
      ],
    ]);
  };},
});
