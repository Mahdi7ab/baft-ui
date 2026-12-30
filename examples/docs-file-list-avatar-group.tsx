import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {FileListDemo} from './docs-forms/file-list';
import FileReact from './docs-forms/file-list.tsx?raw';
import FileAngular from './docs-forms/file-list.component.ts?raw';
import {FileListDemo as FileEnglish} from './docs-forms/file-list.en';
import FileReactEn from './docs-forms/file-list.en.tsx?raw';
import FileAngularEn from './docs-forms/file-list.en.component.ts?raw';
import {AvatarGroupDemo} from './docs-display/avatar-group';
import AvatarReact from './docs-display/avatar-group.tsx?raw';
import AvatarAngular from './docs-display/avatar-group.component.ts?raw';
import {AvatarGroupDemo as AvatarEnglish} from './docs-display/avatar-group.en';
import AvatarReactEn from './docs-display/avatar-group.en.tsx?raw';
import AvatarAngularEn from './docs-display/avatar-group.en.component.ts?raw';

function example(Preview: ComponentType, react: string, angular: string, category: 'form' | 'display'): ComponentGuide['example']['english'] {
  return {preview: <div className={`ref-docs-${category}-example`}><Preview/></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]};
}
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});

const fileMembers = [
  row('items', 'BaftFileListItem[]', 'شناسه، نام، وضعیت و در صورت نیاز اندازه و درصد پیشرفت را بدهید.', 'Provide unique IDs, names, statuses and optional sizes and progress.'),
  row('removable / retryable / disabled', 'boolean', 'نمایش و فعال بودن عملیات را کنترل کنید.', 'Control which actions are available and whether they are disabled.'),
  row('label / locale', 'string', 'عنوان و زبان پیام‌های داخلی را تعیین کنید.', 'Set the title and language of built-in messages.'),
];
export const fileListGuide: ComponentGuide = {
  usage: 'وضعیت فایل‌های انتخاب‌شده یا بارگذاری‌شده را نمایش دهید. ارسال فایل و مدیریت عملیات بر عهدهٔ برنامه است.',
  accessibility: 'هر فایل وضعیت متنی دارد. پیشرفت با کنترل بومی و دکمه‌ها با نام فایل مشخص می‌شوند.',
  example: {...example(FileListDemo, FileReact, FileAngular, 'form'), english: example(FileEnglish, FileReactEn, FileAngularEn, 'form')},
  frameworkApi: {
    React: {component: 'BaftFileList', members: [...fileMembers, row('onRemove / onRetry', '(id: string) => void', 'درخواست عملیات را در برنامه مدیریت کنید.', 'Handle action requests in the host.')]},
    Angular: {component: 'BaftFileListComponent', selector: 'baft-file-list', members: [...fileMembers, row('remove / retry', 'output<string>', 'شناسهٔ فایل در رویداد ارسال می‌شود.', 'Events contain the file ID.')]},
    Vue: {component: 'BaftFileList', members: [...fileMembers, row('remove / retry', 'emit(id)', 'شناسهٔ فایل در رویداد ارسال می‌شود.', 'Events contain the file ID.')]},
  },
};

const avatarMembers = [
  row('members', 'BaftAvatarGroupMember[]', 'برای هر عضو شناسهٔ یکتا، نام و نشانی اختیاری تصویر را بدهید.', 'Provide a unique ID, name and optional image URL for each member.'),
  row('maxVisible', 'number', 'تعداد آواتارهای نمایان را تعیین کنید. پیش‌فرض ۴ و سقف ۱۲ است.', 'Set the visible count. The default is 4 and the maximum is 12.'),
  row('label / locale', 'string', 'عنوان گروه و زبان کنترل را تعیین کنید.', 'Set the group name and control language.'),
];
export const avatarGroupGuide: ComponentGuide = {
  usage: 'برای نمایش گروهی از افراد از آواتارهای هم‌پوشان استفاده کنید. اعضای بیشتر در فهرست بازشونده در دسترس‌اند.',
  accessibility: 'نام هر آواتار در دسترس است و فهرست اعضای بیشتر با صفحه‌کلید باز می‌شود.',
  example: {...example(AvatarGroupDemo, AvatarReact, AvatarAngular, 'display'), english: example(AvatarEnglish, AvatarReactEn, AvatarAngularEn, 'display')},
  frameworkApi: {
    React: {component: 'BaftAvatarGroup', members: avatarMembers},
    Angular: {component: 'BaftAvatarGroupComponent', selector: 'baft-avatar-group', members: avatarMembers},
    Vue: {component: 'BaftAvatarGroup', members: avatarMembers},
  },
};
