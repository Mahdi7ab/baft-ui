import {DocsComponentGuide, type ComponentGuide} from './docs-component-guide';
import TextEditor from './docs-editing/text-editor';
import TextEditorReact from './docs-editing/text-editor.tsx?raw';
import TextEditorAngular from './docs-editing/text-editor.component.ts?raw';
import TextEditorEnglish from './docs-editing/text-editor.en';
import TextEditorEnglishReact from './docs-editing/text-editor.en.tsx?raw';
import TextEditorEnglishAngular from './docs-editing/text-editor.en.component.ts?raw';

const guide = {
  usage: <>برای محتوایی مثل یادداشت سفارش که به قالب‌بندی نیاز دارد، از ویرایشگر متن غنی استفاده کنید.
    یادداشت را تغییر دهید یا بخشی از آن را با نوار ابزار قالب‌بندی کنید؛ خروجی <bdi lang="en">HTML</bdi> به‌صورت متن زیر ویرایشگر دیده می‌شود.</>,
  example: {
    preview: <div className="ref-docs-editing-example"><TextEditor /></div>,
    snippets: [{framework: 'React', code: TextEditorReact}, {framework: 'Angular', code: TextEditorAngular}],
    english: {
      preview: <div className="ref-docs-editing-example"><TextEditorEnglish /></div>,
      snippets: [{framework: 'React', code: TextEditorEnglishReact}, {framework: 'Angular', code: TextEditorEnglishAngular}],
    },
  },
  api: [
    {name: 'value / onChange', values: 'string / callback',
      description: 'محتوا را به صورت HTML نگه دارید و رشتهٔ جدید را بعد از ویرایش دریافت کنید. برای نمایش کد خروجی، آن را به‌صورت متن درج کنید.',
      descriptionEn: 'Store the content as HTML and read the updated string after each edit. To show the HTML source, render it as text.'},
    {name: 'label / dir', values: 'string / rtl | ltr',
      description: 'برای خود ویرایشگر برچسب خوانا تعیین کنید و راستای متن را با زبان محتوا هماهنگ کنید.',
      descriptionEn: 'Give the editor a clear label and match the text direction to the language of the content.'},
    {name: 'toolbar', values: 'readonly BaftTextEditorAction[]',
      description: 'ابزارهایی را که کاربر برای قالب‌بندی نیاز دارد مشخص می‌کند.',
      descriptionEn: 'Choose which formatting tools to make available.'},
  ],
  accessibility: 'برای ناحیهٔ ویرایش برچسب کوتاه و پایدار بگذارید. نام دکمه‌های نوار ابزار باید کارشان را توضیح دهد. در حالت کنتراست بالای سیستم، خط زیر دکمهٔ قالب‌بندی فعال و خط‌چین دور دکمهٔ دارای فوکوس دیده می‌شود. بهتر است خروجی HTML در هر بار تایپ به گویشگر اعلام نشود.',
} satisfies ComponentGuide;

export default function TextEditorGuide() {
  return <DocsComponentGuide guide={guide} />;
}
