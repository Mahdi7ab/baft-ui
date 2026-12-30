import {defineComponent, h, type PropType} from 'vue';
import {fileListText, fileProgress, focusAfterFileRemoval, focusAfterFileRetry, type BaftFileListItem} from '../shared/fields/file-list';
export type {BaftFileListItem, BaftFileStatus} from '../shared/fields/file-list';

export const BaftFileList = defineComponent({name: 'BaftFileList',
  props: {items: {type: Array as PropType<readonly BaftFileListItem[]>, required: true}, label: String,
    locale: {type: String, default: 'fa'}, removable: Boolean, retryable: Boolean, disabled: Boolean},
  emits: ['remove', 'retry'],
  setup(p, {emit}) {
    return () => {
      const t = fileListText(p.locale);
      return h('section', {class: 'bf-file-status-list', lang: p.locale, tabindex: -1, 'aria-label': p.label || t.title}, [
        h('strong', {class: 'bf-file-status-list__title'}, p.label || t.title),
        p.items.length ? h('ul', p.items.map(item => {
          const progress = fileProgress(item.progress);
          return h('li', {key: item.id, tabindex: -1}, [
            h('div', {class: 'bf-file-status-list__body'}, [
              h('bdi', {class: 'bf-file-status-list__name'}, item.name),
              h('div', {class: 'bf-file-status-list__meta'}, [
                h('span', {role: 'status', 'data-status': item.status}, [h('span', {class: 'bf-visually-hidden'}, `${item.name}: `), t.status[item.status]]),
                t.size(item.size) && h('span', t.size(item.size)),
              ]),
              item.status === 'uploading' && h('div', {class: 'bf-file-status-list__progress'}, [
                h('progress', {max: 100, value: progress, 'aria-label': t.progressName(item.name)}),
                progress !== undefined && h('span', {'aria-hidden': 'true'}, t.percent(progress)),
              ]),
              item.status === 'error' && item.error && h('p', {class: 'bf-file-status-list__error'}, item.error),
            ]),
            (p.removable || (p.retryable && item.status === 'error')) && h('div', {class: 'bf-file-status-list__actions'}, [
              p.retryable && item.status === 'error' && h('button', {type: 'button', 'data-action': 'retry', disabled: p.disabled,
                'aria-label': t.retryName(item.name), onClick: (event: MouseEvent) => {
                  if (!p.disabled) {focusAfterFileRetry(event.currentTarget as HTMLButtonElement); emit('retry', item.id);}
                }}, t.retry),
              p.removable && h('button', {type: 'button', 'data-action': 'remove', disabled: p.disabled, 'aria-label': t.removeName(item.name),
                onClick: (event: MouseEvent) => {if (!p.disabled) {focusAfterFileRemoval(event.currentTarget as HTMLButtonElement); emit('remove', item.id);}}}, t.remove),
            ]),
          ]);
        })) : h('p', {class: 'bf-file-status-list__empty'}, t.empty),
      ]);
    };
  },
});
