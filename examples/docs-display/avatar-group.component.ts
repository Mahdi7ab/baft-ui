import {Component} from '@angular/core';
import {BaftAvatarGroupComponent, type BaftAvatarGroupMember} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-avatar-group-demo', standalone: true, imports: [BaftAvatarGroupComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `<baft-avatar-group [members]="members" [maxVisible]="3" label="اعضای تیم" />`})
export class AvatarGroupDemoComponent {
  readonly members: BaftAvatarGroupMember[] = [
    {id: '1', name: 'سارا رضایی'}, {id: '2', name: 'امیر کریمی'}, {id: '3', name: 'مینا احمدی'}, {id: '4', name: 'علی نوری'},
  ];
}
