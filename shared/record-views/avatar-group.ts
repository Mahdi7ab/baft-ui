import {controlLocale} from '../control-locale';

export interface BaftAvatarGroupMember {id: string; name: string; imageUrl?: string}

/** Limit the stack to a practical size while keeping every remaining name available. */
export function avatarGroupLimit(value = 4) {
  return Number.isFinite(value) ? Math.min(12, Math.max(1, Math.trunc(value))) : 4;
}

export function avatarGroupText(locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  return {
    title: fa ? 'اعضای گروه' : 'Group members', empty: fa ? 'عضوی برای نمایش وجود ندارد.' : 'No members to display.',
    more: (count: number) => fa ? `نمایش ${format.format(count)} عضو دیگر` : `Show ${format.format(count)} more ${count === 1 ? 'member' : 'members'}`,
    count: (count: number) => `+${format.format(count)}`,
  };
}
