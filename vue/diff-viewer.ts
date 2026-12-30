import {defineComponent, h} from 'vue';
import {diffLabels, textDiff} from '../shared/record-views/text-diff';
export type {BaftDiffKind, BaftDiffLine, BaftTextDiff} from '../shared/record-views/text-diff';

export const BaftDiffViewer = defineComponent({name: 'BaftDiffViewer',
  props: {before: {type: String, required: true}, after: {type: String, required: true}, label: String,
    locale: {type: String, default: 'fa'}, maxLines: Number},
  setup(p) {
    return () => {
      const diff = textDiff(p.before, p.after, p.maxLines), t = diffLabels(p.locale);
      return h('section', {class: 'bf-diff-viewer', lang: p.locale, 'aria-label': p.label || t.title}, [
        h('header', [h('strong', p.label || t.title), h('span', t.summary(diff.added, diff.removed))]),
        diff.truncated && h('p', {class: 'bf-diff-viewer__note'}, t.truncated),
        diff.coarse && h('p', {class: 'bf-diff-viewer__note'}, t.coarse),
        diff.lines.length ? h('div', {class: 'bf-diff-viewer__scroll', tabindex: 0, role: 'region', 'aria-label': t.table}, [
          h('table', [h('caption', {class: 'bf-visually-hidden'}, t.table), h('thead', [h('tr',
            [t.before, t.after, t.change, t.text].map(text => h('th', {scope: 'col'}, text)))]),
          h('tbody', diff.lines.map((line, index) => h('tr', {key: index, 'data-kind': line.kind}, [
            h('td', {class: 'bf-diff-viewer__number', dir: 'ltr'}, line.before), h('td', {class: 'bf-diff-viewer__number', dir: 'ltr'}, line.after),
            h('td', {class: 'bf-diff-viewer__kind'}, [h('span', {'aria-hidden': 'true'}, line.kind === 'added' ? '+' : line.kind === 'removed' ? '−' : '·'),
              h('span', {class: 'bf-visually-hidden'}, t[line.kind])]), h('td', [h('code', {dir: 'auto'}, line.text)]),
          ]))),
          ]),
        ]) : h('p', {class: 'bf-diff-viewer__note'}, t.empty),
      ]);
    };
  },
});
