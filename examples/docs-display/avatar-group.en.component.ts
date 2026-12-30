import {Component} from '@angular/core';
import {BaftAvatarGroupComponent, type BaftAvatarGroupMember} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-avatar-group-demo', standalone: true, imports: [BaftAvatarGroupComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `<baft-avatar-group [members]="members" [maxVisible]="3" label="Team members" locale="en" />`})
export class AvatarGroupDemoComponent {
  readonly members: BaftAvatarGroupMember[] = [
    {id: '1', name: 'Sara Rezaei'}, {id: '2', name: 'Amir Karimi'}, {id: '3', name: 'Mina Ahmadi'}, {id: '4', name: 'Ali Nouri'},
  ];
}
