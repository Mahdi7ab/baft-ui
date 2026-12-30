import {BaftAvatarGroup, type BaftAvatarGroupMember} from '../../react';
import '../../styles/tokens.css';
import '../../styles/avatar-group.css';

const members: BaftAvatarGroupMember[] = [
  {id: '1', name: 'سارا رضایی'}, {id: '2', name: 'امیر کریمی'}, {id: '3', name: 'مینا احمدی'}, {id: '4', name: 'علی نوری'},
];
export function AvatarGroupDemo() {
  return <div lang="fa" dir="rtl"><BaftAvatarGroup members={members} maxVisible={3} label="اعضای تیم"/></div>;
}
