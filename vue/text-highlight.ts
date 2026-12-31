import {defineComponent, h} from 'vue';
import {highlightText} from '../shared/text-highlight';

export const BaftTextHighlight = defineComponent({name: 'BaftTextHighlight',
  props: {text: {type: String, required: true}, query: {type: String, required: true}},
  setup: p => () => h('span', {class: 'bf-text-highlight'}, highlightText(p.text, p.query).map((part, index) =>
    part.highlighted ? h('mark', {key: index}, part.text) : part.text)),
});
