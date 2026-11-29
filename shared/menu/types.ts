export interface BaftMenuLink {
  label: string;
  href: string;
  /** Supplementary text, such as the number of items in a category. */
  badge?: string;
}
export interface BaftMenuGroup {
  label: string;
  links: readonly BaftMenuLink[];
  /** Groups are initially open unless set to false. A current page also opens its group. */
  defaultOpen?: boolean;
}
export type BaftMenuOrientation = 'horizontal' | 'vertical';
