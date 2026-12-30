import {computed, defineComponent, h, nextTick, ref, vModelText, withDirectives, type PropType} from 'vue';
import {useBaftId} from '../ids';
import {usePanelPosition} from './use-panel-position';
import {dismissNavGuide} from '../../shared/navigation/keyboard';

export interface GuideAction { id: string; label: string; description?: string }
/** The host owns the one-based tour position and handles advancing or ending it. */
export interface GuideStep { position: number; total: number; title: string; description: string }

export const SmartGuideAssistant = defineComponent({
  name: 'SmartGuideAssistant',
  props: {
    open: {type: Boolean, default: undefined},
    title: {type: String, default: 'راهنما'},
    welcome: String,
    message: String,
    actions: {type: Array as PropType<readonly GuideAction[]>, default: () => []},
    step: Object as PropType<GuideStep>,
    command: String,
    voiceEnabled: Boolean,
    listening: Boolean,
    closeLabel: {type: String, default: 'بستن'},
    nextLabel: {type: String, default: 'مرحله بعد'},
    finishLabel: {type: String, default: 'پایان'},
    commandLabel: {type: String, default: 'فرمان دستیار'},
    sendLabel: {type: String, default: 'ارسال'},
    voiceLabel: {type: String, default: 'فرمان صوتی'},
    onOpenChange: Function as PropType<(open: boolean) => void>,
    onDismissWelcome: Function as PropType<() => void>,
    onAction: Function as PropType<(action: GuideAction) => void>,
    onNextStep: Function as PropType<() => void>,
    onEndTour: Function as PropType<() => void>,
    onCommandChange: Function as PropType<(value: string) => void>,
    onSendCommand: Function as PropType<(value: string) => void>,
    onVoiceToggle: Function as PropType<() => void>,
  },
  emits: {'update:open': (_open: boolean) => true, 'update:command': (_value: string) => true},
  setup(props, {emit}) {
    const {id, anchor} = useBaftId();
    const panelId = `${id}-guide`;
    const localOpen = ref(false);
    const localCommand = ref('');
    const dismissed = ref(false);
    const trigger = ref<HTMLButtonElement>();
    const root = ref<HTMLElement>();
    usePanelPosition(root);
    const input = ref<HTMLInputElement>();
    const panel = ref<HTMLElement>();
    const open = computed(() => props.open ?? localOpen.value);
    const command = computed(() => props.command ?? localCommand.value);

    function setOpen(value: boolean) {
      if (props.open === undefined) localOpen.value = value;
      emit('update:open', value);
      props.onOpenChange?.(value);
      if (!value) trigger.value?.focus();
    }
    function setCommand(value: string) {
      if (props.command === undefined) localCommand.value = value;
      emit('update:command', value);
      props.onCommandChange?.(value);
      void nextTick(() => {
        if (input.value && input.value.value !== command.value) input.value.value = command.value;
      });
    }

    function runAction(event: MouseEvent, action: (() => void) | undefined) {
      if (!action) return;
      const button = event.currentTarget as HTMLButtonElement;
      const hadFocus = button.ownerDocument.activeElement === button;
      action();
      if (!hadFocus) return;
      // Advancing to the last step or swapping action/step views can remove the focused control.
      void nextTick(() => {
        if (open.value && (!button.isConnected || button.disabled) && button.ownerDocument.activeElement === button.ownerDocument.body) {
          const next = panel.value?.querySelector<HTMLButtonElement>(':scope > section button:not(:disabled), :scope > button:not(:disabled)');
          (next ?? input.value)?.focus();
        }
      });
    }

    return () => h('div', {
      ...anchor, ref: root, class: 'ui-nav ui-nav-guide', onKeydown: (event: KeyboardEvent) => {
        dismissNavGuide(event, event.currentTarget as HTMLElement, open.value, () => setOpen(false));
      },
    }, [
      h('button', {ref: trigger, type: 'button', 'aria-controls': panelId, 'aria-expanded': open.value,
        onClick: () => setOpen(!open.value)}, props.title),
      !open.value && props.welcome && !dismissed.value ? h('aside', {class: 'ui-nav-panel'}, [
        h('p', props.welcome), h('button', {type: 'button', onClick: () => {
          dismissed.value = true;
          props.onDismissWelcome?.();
          trigger.value?.focus();
        }}, props.closeLabel),
      ]) : null,
      h('section', {ref: panel, id: panelId, hidden: !open.value, class: open.value ? 'ui-nav-panel ui-nav-stack' : undefined,
        'aria-label': props.title}, !open.value ? [] : [
        h('header', {class: 'ui-nav-row'}, [h('strong', props.title), h('button', {
          type: 'button', onClick: () => setOpen(false),
        }, props.closeLabel)]),
        props.message ? h('p', {role: 'status'}, props.message) : null,
        props.step ? h('section', {'aria-live': 'polite'}, [
          h('small', `${props.step.position} / ${props.step.total}`), h('strong', props.step.title), h('p', props.step.description),
          h('div', {class: 'ui-nav-row'}, [
            props.step.position < props.step.total ? h('button', {
              type: 'button', disabled: !props.onNextStep, onClick: (event: MouseEvent) => runAction(event, props.onNextStep),
            }, props.nextLabel) : null,
            h('button', {type: 'button', disabled: !props.onEndTour, onClick: (event: MouseEvent) => runAction(event, props.onEndTour)}, props.finishLabel),
          ]),
        ]) : props.actions.map(action => h('button', {
          key: action.id, type: 'button', disabled: !props.onAction, onClick: (event: MouseEvent) => runAction(event, () => props.onAction?.(action)),
        }, [action.label, action.description ? h('small', action.description) : null])),
        h('form', {class: 'ui-nav-row', onSubmit: (event: SubmitEvent) => {
          event.preventDefault();
          const value = command.value.trim();
          if (value && props.onSendCommand) {
            input.value?.focus();
            props.onSendCommand(value);
          }
        }}, [
          withDirectives(h('input', {ref: input, 'aria-label': props.commandLabel, placeholder: props.commandLabel,
            'onUpdate:modelValue': setCommand}), [[vModelText, command.value]]),
          props.voiceEnabled && props.onVoiceToggle ? h('button', {
            type: 'button', 'aria-pressed': props.listening, onClick: () => props.onVoiceToggle?.(),
          }, props.voiceLabel) : null,
          h('button', {type: 'submit', disabled: !command.value.trim() || !props.onSendCommand}, props.sendLabel),
        ]),
      ]),
    ]);
  },
});
