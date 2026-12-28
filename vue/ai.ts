// Optional UI SDK controls for Vue hosts. Apply Baft classes to the controls.
export {Input as BaftAgentInput} from '@ui-sdk/vue/input';
export {Textarea as BaftAgentTextarea} from '@ui-sdk/vue/textarea';
export {Button as BaftAgentButton} from '@ui-sdk/vue/button';
export {Select as BaftAgentSelect, SelectTrigger, SelectValue, SelectContent, SelectList, SelectItem} from '@ui-sdk/vue/select';
export {Switch as BaftAgentSwitch} from '@ui-sdk/vue/switch';
export {createBaftAgent, type BaftAgent, type BaftAgentPermission} from '../ai/agent';
