import type {BaftMenuGroup} from './types';

export function menuGroupContainsHref(group: BaftMenuGroup, href: string | undefined): boolean {
  return href !== undefined && (group.links.some(link => link.href === href) ||
    !!group.groups?.some(child => menuGroupContainsHref(child, href)));
}
