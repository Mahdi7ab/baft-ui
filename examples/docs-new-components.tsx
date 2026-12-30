import {CodeBlockDemo as CodeBlockDemo} from './docs-display/code-block';
import CodeBlockReact from './docs-display/code-block.tsx?raw';
import CodeBlockAngular from './docs-display/code-block.component.ts?raw';
import {CodeBlockDemo as CodeBlockEnglishDemo} from './docs-display/code-block.en';
import CodeBlockEnglishReact from './docs-display/code-block.en.tsx?raw';
import CodeBlockEnglishAngular from './docs-display/code-block.en.component.ts?raw';
import {SplitPaneDemo as SplitPaneDemo} from './docs-display/split-pane';
import SplitPaneReact from './docs-display/split-pane.tsx?raw';
import SplitPaneAngular from './docs-display/split-pane.component.ts?raw';
import {SplitPaneDemo as SplitPaneEnglishDemo} from './docs-display/split-pane.en';
import SplitPaneEnglishReact from './docs-display/split-pane.en.tsx?raw';
import SplitPaneEnglishAngular from './docs-display/split-pane.en.component.ts?raw';
import {TreeViewDemo as TreeViewDemo} from './docs-navigation/tree-view';
import TreeViewReact from './docs-navigation/tree-view.tsx?raw';
import TreeViewAngular from './docs-navigation/tree-view.component.ts?raw';
import {TreeViewDemo as TreeViewEnglishDemo} from './docs-navigation/tree-view.en';
import TreeViewEnglishReact from './docs-navigation/tree-view.en.tsx?raw';
import TreeViewEnglishAngular from './docs-navigation/tree-view.en.component.ts?raw';
import type {ComponentType} from 'react';
import type {ComponentGuide} from './docs-component-guide';

function example(Preview: ComponentType, react: string, angular: string, className: string): ComponentGuide['example']['english'] {
  return {preview: <div className={className}><Preview/></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]};
}

export const newDisplayGuides: Record<'code-block' | 'split-pane', ComponentGuide> = {
  "code-block": {
    usage: "برای نمایش قطعه‌کد خوانا با امکان کپی و شکستن خط‌ها از نمایش کد استفاده کنید.", accessibility: "دکمه‌ها نام قابل خواندن دارند و نتیجهٔ کپی اعلام می‌شود. محتوای کد از صفحه‌کلید قابل پیمایش است.",
    example: {...example(CodeBlockDemo, CodeBlockReact, CodeBlockAngular, 'ref-docs-display-example'),
      english: example(CodeBlockEnglishDemo, CodeBlockEnglishReact, CodeBlockEnglishAngular, 'ref-docs-display-example')},
    frameworkApi: {
      React: {component: 'BaftCodeBlock', members: [{name: "code / language / label", values: "string / string / string", description: "متن اصلی، نام زبان و عنوان نمایش را بدهید.", descriptionEn: "Provide the source text, language name and display label."},
        {name: "lineNumbers / copyable / locale", values: "boolean / boolean / string", description: "شمارهٔ خط و دکمهٔ کپی به‌طور پیش‌فرض فعال‌اند. زبان رابط پیش‌فرض فارسی است.", descriptionEn: "Line numbers and copying are enabled by default. UI labels default to Persian."}]},
      Angular: {component: 'BaftCodeBlockComponent', selector: 'baft-code-block', members: [{name: "code / language / label", values: "string / string / string", description: "متن اصلی، نام زبان و عنوان نمایش را بدهید.", descriptionEn: "Provide the source text, language name and display label."},
        {name: "lineNumbers / copyable / locale", values: "boolean / boolean / string", description: "شمارهٔ خط و دکمهٔ کپی به‌طور پیش‌فرض فعال‌اند. زبان رابط پیش‌فرض فارسی است.", descriptionEn: "Line numbers and copying are enabled by default. UI labels default to Persian."}]},
      Vue: {component: 'BaftCodeBlock', members: [{name: "code / language / label", values: "string / string / string", description: "متن اصلی، نام زبان و عنوان نمایش را بدهید.", descriptionEn: "Provide the source text, language name and display label."},
        {name: "lineNumbers / copyable / locale", values: "boolean / boolean / string", description: "شمارهٔ خط و دکمهٔ کپی به‌طور پیش‌فرض فعال‌اند. زبان رابط پیش‌فرض فارسی است.", descriptionEn: "Line numbers and copying are enabled by default. UI labels default to Persian."}]},
    },
  },
  "split-pane": {
    usage: "برای دو ناحیهٔ کنار هم که کاربر می‌تواند اندازه‌شان را تغییر دهد از پنل‌های قابل تنظیم استفاده کنید.", accessibility: "جداکننده فوکوس می‌گیرد و با کلیدهای جهت، Home و End اندازه را تغییر می‌دهد. با نگه داشتن Shift گام بزرگ‌تر می‌شود.",
    example: {...example(SplitPaneDemo, SplitPaneReact, SplitPaneAngular, 'ref-docs-display-example'),
      english: example(SplitPaneEnglishDemo, SplitPaneEnglishReact, SplitPaneEnglishAngular, 'ref-docs-display-example')},
    frameworkApi: {
      React: {component: 'BaftSplitPane', members: [{name: "value / onValueChange", values: "number / (number) => void", description: "درصد پنل نخست و تابع دریافت مقدار جدید را بدهید.", descriptionEn: "Provide the first panel percentage and a callback for changes."},
        {name: "min / max / label / locale", values: "number / number / string / string", description: "حدود درصد و نام جداکننده را تعیین کنید. حدود پیش‌فرض ۲۰ و ۸۰ هستند.", descriptionEn: "Set percentage bounds and the separator name. The default bounds are 20 and 80."},
        {name: "primary / secondary", values: "ReactNode / ReactNode", description: "محتوای هر دو پنل را مشخص کنید.", descriptionEn: "Provide content for both panels."}]},
      Angular: {component: 'BaftSplitPaneComponent', selector: 'baft-split-pane', members: [{name: "value / valueChange", values: "number / output<number>", description: "درصد پنل نخست را کنترل کنید و رویداد تغییر را دریافت کنید.", descriptionEn: "Control the first panel percentage and handle value changes."},
        {name: "min / max / label / locale", values: "number / number / string / string", description: "حدود درصد و نام جداکننده را تعیین کنید. حدود پیش‌فرض ۲۰ و ۸۰ هستند.", descriptionEn: "Set percentage bounds and the separator name. The default bounds are 20 and 80."},
        {name: "splitPrimary / splitSecondary", values: "content selectors", description: "محتوا را با نشانگرهای splitPrimary و splitSecondary به مؤلفه بدهید.", descriptionEn: "Project content using the splitPrimary and splitSecondary attributes."}]},
      Vue: {component: 'BaftSplitPane', members: [{name: "min / max / label / locale", values: "number / number / string / string", description: "حدود درصد و نام جداکننده را تعیین کنید. حدود پیش‌فرض ۲۰ و ۸۰ هستند.", descriptionEn: "Set percentage bounds and the separator name. The default bounds are 20 and 80."},
        {name: "modelValue / update:modelValue", values: "number / event", description: "درصد پنل نخست را با v-model کنترل کنید.", descriptionEn: "Control the first panel percentage with v-model."},
        {name: "primary / secondary", values: "named slots", description: "محتوای هر پنل را در اسلات نام‌دار آن بگذارید.", descriptionEn: "Provide each panel’s content in its named slot."}]},
    },
  },
};

export const newNavigationGuides: Record<'tree-view', ComponentGuide> = {
  "tree-view": {
    usage: "برای مرور ساختارهای سلسله‌مراتبی مانند پوشه‌ها از نمای درختی استفاده کنید. شناسهٔ هر گره باید در کل درخت یکتا باشد. غیرفعال کردن شاخه فرزندان آن را هم غیرفعال می‌کند.", accessibility: "با Tab وارد درخت شوید. با کلیدهای جهت بین گره‌ها حرکت کنید و شاخه‌ها را باز یا بسته کنید. Enter یا Space گره را انتخاب می‌کند. جهت باز شدن در رابط راست‌به‌چپ هماهنگ می‌شود.",
    example: {...example(TreeViewDemo, TreeViewReact, TreeViewAngular, 'ref-docs-navigation-example'),
      english: example(TreeViewEnglishDemo, TreeViewEnglishReact, TreeViewEnglishAngular, 'ref-docs-navigation-example')},
    frameworkApi: {
      React: {component: 'BaftTreeView', members: [{name: "label / nodes", values: "string / readonly BaftTreeNode[]", description: "نام درخت و گره‌ها را بدهید. هر گره شناسه، برچسب و در صورت نیاز فرزند یا وضعیت غیرفعال دارد.", descriptionEn: "Provide a tree name and nodes. Each node has an ID, label and optional children or disabled state."},
        {name: "selectedId / expandedIds", values: "string / readonly string[]", description: "شناسهٔ انتخاب‌شده و فهرست شاخه‌های باز را در برنامه نگه دارید.", descriptionEn: "Keep the selected ID and expanded branch IDs in the host."},
        {name: "onSelectedChange / onExpandedChange", values: "(string) => void / (string[]) => void", description: "درخواست انتخاب یا تغییر شاخه‌های باز را در برنامه اعمال کنید.", descriptionEn: "Apply selection and expansion requests in the host."}]},
      Angular: {component: 'BaftTreeViewComponent', selector: 'baft-tree-view', members: [{name: "label / nodes", values: "string / readonly BaftTreeNode[]", description: "نام درخت و گره‌ها را بدهید. هر گره شناسه، برچسب و در صورت نیاز فرزند یا وضعیت غیرفعال دارد.", descriptionEn: "Provide a tree name and nodes. Each node has an ID, label and optional children or disabled state."},
        {name: "selectedId / selectedChange / expandedIds / expandedChange", values: "inputs / outputs", description: "شناسهٔ انتخاب و شاخه‌های باز را کنترل کنید.", descriptionEn: "Control the selected ID and expanded branches through inputs and outputs."}]},
      Vue: {component: 'BaftTreeView', members: [{name: "label / nodes", values: "string / readonly BaftTreeNode[]", description: "نام درخت و گره‌ها را بدهید. هر گره شناسه، برچسب و در صورت نیاز فرزند یا وضعیت غیرفعال دارد.", descriptionEn: "Provide a tree name and nodes. Each node has an ID, label and optional children or disabled state."},
        {name: "selectedId / expandedIds", values: "v-model:selectedId / v-model:expandedIds", description: "انتخاب و شاخه‌های باز را با مدل‌های نام‌دار کنترل کنید.", descriptionEn: "Control selection and expanded branches with named v-model bindings."}]},
    },
  },
};
