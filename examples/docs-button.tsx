import {useId, useState} from 'react';
import {Button, Choice, FormField, Select} from '../react/primitives';
import {RefIcon} from './ref-icon';
import {ButtonExample, defaultButtonExampleOptions, type ButtonExampleOptions} from './docs-button-example';
import reactSource from './docs-button-example.tsx?raw';
import angularSource from './docs-button-example.component.ts?raw';
import {DocsComponentGuide, type ComponentGuide} from './docs-component-guide';

const buttonGuide = {
  usage: <>برای انجام یک عمل، مثل ثبت فرم یا تغییر یک مقدار، از <code dir="ltr" lang="en">Button</code> استفاده کنید. برای رفتن به صفحه‌ای دیگر، لینک مناسب‌تر است.</>,
  api: [
    {name: 'variant', values: 'primary | secondary | ghost | danger', description: <>ظاهر دکمه را تعیین می‌کند؛ پیش‌فرض <code dir="ltr" lang="en">primary</code> است.</>},
    {name: 'size', values: 'sm | md | lg', description: <>اندازهٔ دکمه؛ پیش‌فرض <code dir="ltr" lang="en">md</code> است.</>},
    {name: 'type', values: 'button | submit | reset', description: <>نوع دکمه؛ پیش‌فرض <code dir="ltr" lang="en">button</code> است و فرم را ارسال نمی‌کند.</>},
    {name: 'onClick', values: 'event handler', description: 'تابعی که هنگام فعال‌کردن دکمه اجرا می‌شود.'},
    {name: 'loading', values: 'boolean', description: 'نشانگر انتظار را نمایش می‌دهد و تا پایان انتظار، دکمه را غیرفعال می‌کند.'},
    {name: 'disabled', values: 'boolean', description: 'فعال‌کردن دکمه را متوقف می‌کند.'},
    {name: 'fullWidth', values: 'boolean', description: 'دکمه را به پهنای ظرف آن گسترش می‌دهد.'},
  ],
  accessibility: <>متن دکمه را با نام عمل بنویسید، مثل «ثبت سفارش». اگر دکمه فقط آیکون دارد، نام عمل را با <code dir="ltr" lang="en">aria-label</code> مشخص کنید. دکمهٔ فعال با <kbd dir="ltr" lang="en">Enter</kbd> و <kbd dir="ltr" lang="en">Space</kbd> کار می‌کند.</>,
} satisfies Pick<ComponentGuide, 'usage' | 'api' | 'accessibility'>;

const variants = {
  primary: 'اصلی', secondary: 'ثانویه', ghost: 'بدون کادر', danger: 'خطر',
} satisfies Record<ButtonExampleOptions['variant'], string>;
const sizes = {
  sm: 'کوچک', md: 'متوسط', lg: 'بزرگ',
} satisfies Record<ButtonExampleOptions['size'], string>;
const toggles = [
  ['disabled', 'غیرفعال'], ['loading', 'در حال بارگذاری'], ['fullWidth', 'تمام‌عرض'],
] as const;

function ButtonOptionSelect<T extends string>({label, name, choices, value, onChange}: {
  label: string; name: string; choices: Record<T, string>; value: T; onChange: (value: T) => void;
}) {
  const keys = Object.keys(choices) as T[];
  return <FormField label={label}>
    {attrs => <Select {...attrs} name={name} controlSize="lg" value={value} onChange={event => {
      const next = keys.find(key => key === event.currentTarget.value);
      if (next !== undefined) onChange(next);
    }}>
      {keys.map(key => <option key={key} value={key}>{choices[key]}</option>)}
    </Select>}
  </FormField>;
}

function reactOptions({variant, size, disabled, loading, fullWidth}: ButtonExampleOptions) {
  return [`  variant: '${variant}',`, `  size: '${size}',`, `  disabled: ${disabled},`,
    `  loading: ${loading},`, `  fullWidth: ${fullWidth},`];
}

function angularOptions({variant, size, disabled, loading, fullWidth}: ButtonExampleOptions) {
  return [`      variant="${variant}"`, `      size="${size}"`, `      [disabled]="${disabled}"`,
    `      [loading]="${loading}"`, `      [fullWidth]="${fullWidth}"`];
}

// Customize only the defaults block; the rest is the checked-in, compilable example.
function withOptions(source: string, format: (options: ButtonExampleOptions) => string[], options: ButtonExampleOptions) {
  const newline = source.includes('\r\n') ? '\r\n' : '\n';
  return source.replace(format(defaultButtonExampleOptions).join(newline), format(options).join(newline));
}

export function ButtonGuide() {
  const id = useId();
  const [options, setOptions] = useState(defaultButtonExampleOptions);
  const [resetVersion, setResetVersion] = useState(0);

  function update<K extends keyof ButtonExampleOptions>(name: K, value: ButtonExampleOptions[K]) {
    setOptions(previous => ({...previous, [name]: value}));
  }

  function reset() {
    setOptions(defaultButtonExampleOptions);
    setResetVersion(previous => previous + 1);
  }

  return <DocsComponentGuide guide={{...buttonGuide, example: {
    controls: <div className="ref-docs-example-controls" role="group" aria-labelledby={id}>
      <h3 id={id}>تنظیمات نمونه</h3>
      <p className="ref-lead">تغییرات هم در پیش‌نمایش و هم در کد اعمال می‌شوند.</p>
      <div className="ref-docs-example-selects">
        <ButtonOptionSelect label="ظاهر" name="variant" choices={variants} value={options.variant}
          onChange={value => update('variant', value)} />
        <ButtonOptionSelect label="اندازه" name="size" choices={sizes} value={options.size}
          onChange={value => update('size', value)} />
      </div>
      <div className="ref-docs-example-toggles">
        {toggles.map(([name, label]) => <label key={name}>
          <Choice name={name} checked={options[name]} onChange={event => update(name, event.currentTarget.checked)} />
          {label}
        </label>)}
        <Button variant="ghost" size="lg" onClick={reset}><RefIcon name="reset" />بازنشانی</Button>
      </div>
    </div>,
    preview: <div className="ref-docs-button-example"><ButtonExample key={resetVersion} options={options} /></div>,
    formatVueCode: code => options === defaultButtonExampleOptions ? code : code.replace('<Button @click=', () =>
      `<Button variant="${options.variant}" size="${options.size}" :disabled="${options.disabled}" :loading="${options.loading}" :full-width="${options.fullWidth}" @click=`),
    snippets: [
      {framework: 'React', code: withOptions(reactSource, reactOptions, options)},
      {framework: 'Angular', code: withOptions(angularSource, angularOptions, options)},
    ],
  }}} />;
}
