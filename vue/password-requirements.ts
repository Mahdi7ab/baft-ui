import {defineComponent, h, onMounted, ref, type PropType} from 'vue';
import {passwordRequirementsModel, type BaftPasswordPolicy} from '../shared/password-requirements';
export type {BaftPasswordPolicy} from '../shared/password-requirements';

export const BaftPasswordRequirements = defineComponent({name: 'BaftPasswordRequirements',
  props: {value: {type: String, required: true}, policy: {type: Object as PropType<BaftPasswordPolicy>, default: () => ({})},
    label: String, descriptionId: String, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {
    const mounted = ref(false); onMounted(() => {mounted.value = true;});
    return () => {
      const m = passwordRequirementsModel(mounted.value ? p.value : '', p.policy, p.locale);
      return h('div', {class: 'bf-password-requirements', id: p.descriptionId, lang: p.locale, dir: p.dir}, [
        h('p', [h('strong', p.label || m.text.title)]), m.error !== null ? h('p', {role: 'status'}, m.error) : [
          h('span', {class: 'bf-password-requirements__summary', role: 'status', 'aria-atomic': 'true'}, m.summary),
          h('progress', {value: m.met, max: m.checks.length, 'aria-hidden': 'true'}),
          h('ul', m.checks.map(check => h('li', {key: check.id, 'data-met': check.met}, [
            h('i', {'aria-hidden': 'true'}, check.met ? '✓' : '○'), h('span', check.label), h('small', check.met ? m.text.met : m.text.pending),
          ]))),
        ],
      ]);
    };
  },
});
