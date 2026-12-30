import {BaftAvatarGroup, type BaftAvatarGroupMember} from '../../react';
import '../../styles/tokens.css';
import '../../styles/avatar-group.css';

const members: BaftAvatarGroupMember[] = [
  {id: '1', name: 'Sara Rezaei'}, {id: '2', name: 'Amir Karimi'}, {id: '3', name: 'Mina Ahmadi'}, {id: '4', name: 'Ali Nouri'},
];
export function AvatarGroupDemo() {
  return <div lang="en" dir="ltr"><BaftAvatarGroup members={members} maxVisible={3} label="Team members" locale="en"/></div>;
}
