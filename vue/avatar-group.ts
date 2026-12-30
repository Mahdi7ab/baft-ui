import {defineComponent, h, type PropType} from 'vue';
import {BaftAvatar} from './display/presentation';
import {avatarGroupLimit, avatarGroupText, type BaftAvatarGroupMember} from '../shared/record-views/avatar-group';
export type {BaftAvatarGroupMember} from '../shared/record-views/avatar-group';

export const BaftAvatarGroup = defineComponent({name: 'BaftAvatarGroup',
  props: {members: {type: Array as PropType<readonly BaftAvatarGroupMember[]>, required: true}, maxVisible: Number,
    label: String, locale: {type: String, default: 'fa'}},
  setup(p) {
    return () => {
      const t = avatarGroupText(p.locale), limit = avatarGroupLimit(p.maxVisible), rest = p.members.slice(limit);
      return h('section', {class: 'bf-avatar-group', lang: p.locale, 'aria-label': p.label || t.title}, [
        p.members.length ? h('div', {class: 'bf-avatar-group__row'}, [
          h('ul', {class: 'bf-avatar-group__faces'}, p.members.slice(0, limit).map(member =>
            h('li', {key: member.id, title: member.name}, [h(BaftAvatar, {name: member.name, imageUrl: member.imageUrl})]))),
          !!rest.length && h('details', {class: 'bf-avatar-group__more'}, [
            h('summary', {'aria-label': t.more(rest.length)}, [h('bdi', t.count(rest.length))]),
            h('ul', rest.map(member => h('li', {key: member.id}, [h('bdi', member.name)]))),
          ]),
        ]) : h('p', {class: 'bf-avatar-group__empty'}, t.empty),
      ]);
    };
  },
});
