export type BaftMenuMode = 'open' | 'icons' | 'closed';

/** SVG path commands on a 24 × 24 grid, rendered with a rounded 1.75px stroke. */
export type BaftMenuIcon = string;

export interface BaftMenuLink {
  label: string;
  href: string;
  icon?: BaftMenuIcon;
  /** Supplementary text, such as the number of items in a category. */
  badge?: string;
}
export interface BaftMenuGroup {
  label: string;
  links: readonly BaftMenuLink[];
  /** Nested disclosures, in display order after this group's links. */
  groups?: readonly BaftMenuGroup[];
  badge?: string;
  icon?: BaftMenuIcon;
  /** Groups are initially open unless set to false. A current page also opens its ancestors. */
  defaultOpen?: boolean;
}
export type BaftMenuOrientation = 'horizontal' | 'vertical';
