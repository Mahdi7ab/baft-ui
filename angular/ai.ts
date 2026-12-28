// Optional UI SDK directives for Angular hosts. Apply Baft classes to their hosts.
export {Input as BaftAgentInputDirective} from '@ui-sdk/angular/input';
export {Textarea as BaftAgentTextareaDirective} from '@ui-sdk/angular/textarea';
export {Button as BaftAgentButtonDirective} from '@ui-sdk/angular/button';
export {Switch as BaftAgentSwitch} from '@ui-sdk/angular/switch';
export {Select as BaftAgentSelect, SelectTrigger, SelectValue, SelectContent, SelectList, SelectItem} from '@ui-sdk/angular/select';
export {createBaftAgent, type BaftAgent, type BaftAgentPermission} from '../ai/agent';
