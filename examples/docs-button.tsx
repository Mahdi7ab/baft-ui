import {useId, useState} from 'react';
import {Button, Choice, FormField, Select} from '../react/primitives';
import {useDocsFramework} from './docs-framework';
import {RefIcon} from './ref-icon';
import {ButtonExample, defaultButtonExampleOptions, type ButtonExampleOptions} from './docs-button-example';
import reactSource from './docs-button-example.tsx?raw';
import angularSource from './docs-button-example.component.ts?raw';
import {ButtonEnglishExample} from './docs-button-example.en';
import englishReactSource from './docs-button-example.en.tsx?raw';
import englishAngularSource from './docs-button-example.en.component.ts?raw';
import {DocsComponentGuide, type ComponentGuide} from './docs-component-guide';

const buttonGuide = {
  usage: <>برای انجام یک عمل، مثل ثبت فرم یا تغییر یک مقدار، از <code dir="ltr" lang="en">Button</code> استفاده کنید. برای رفتن به صفحه‌ای دیگر، لینک مناسب‌تر است.</>,
  api: [
    {name: 'variant', values: 'primary | secondary | ghost | danger',
      description: <>ظاهر دکمه را تعیین می‌کند؛ پیش‌فرض <code dir="ltr" lang="en">primary</code> است.</>,
      descriptionEn: 'Sets the button style. Defaults to “primary”.'},
    {name: 'size', values: 'sm | md | lg',
      description: <>اندازهٔ دکمه؛ پیش‌فرض <code dir="ltr" lang="en">md</code> است.</>,
      descriptionEn: 'Sets the button size. Defaults to “md”.'},
    {name: 'type', values: 'button | submit | reset',
      description: <>نوع دکمه؛ پیش‌فرض <code dir="ltr" lang="en">button</code> است و فرم را ارسال نمی‌کند.</>,
      descriptionEn: 'Sets the native button type. The default, “button”, does not submit the form.'},
    {name: 'onClick', values: 'event handler',
      description: 'تابعی که هنگام فعال‌کردن دکمه اجرا می‌شود.',
      descriptionEn: 'Runs when the user activates the button.'},
    {name: 'loading', values: 'boolean',
      description: 'نشانگر انتظار را نمایش می‌دهد و تا پایان انتظار، دکمه را غیرفعال می‌کند.',
      descriptionEn: 'Shows a loading indicator and disables the button until loading finishes.'},
    {name: 'disabled', values: 'boolean',
      description: 'فعال‌کردن دکمه را متوقف می‌کند.',
      descriptionEn: 'Prevents the user from activating the button.'},
    {name: 'fullWidth', values: 'boolean',
      description: 'دکمه را به پهنای ظرف آن گسترش می‌دهد.',
      descriptionEn: 'Makes the button fill the width of its container.'},
  ],
  accessibility: <>متن دکمه را با نام عمل بنویسید، مثل «ثبت سفارش». اگر دکمه فقط آیکون دارد، نام عمل را با <code dir="ltr" lang="en">aria-label</code> مشخص کنید. دکمهٔ فعال با <kbd dir="ltr" lang="en">Enter</kbd> و <kbd dir="ltr" lang="en">Space</kbd> کار می‌کند.</>,
} satisfies Pick<ComponentGuide, 'usage' | 'api' | 'accessibility'>;

const labels = {
  persian: {
    title: 'تنظیمات نمونه',
    description: 'تغییرات هم در پیش‌نمایش و هم در کد اعمال می‌شوند.',
    variant: 'ظاهر', size: 'اندازه', reset: 'بازنشانی',
    variants: {primary: 'اصلی', secondary: 'ثانویه', ghost: 'بدون کادر', danger: 'خطر'},
    sizes: {sm: 'کوچک', md: 'متوسط', lg: 'بزرگ'},
    toggles: {disabled: 'غیرفعال', loading: 'در حال بارگذاری', fullWidth: 'تمام‌عرض'},
  },
  english: {
    title: 'Example settings',
    description: 'Your changes apply to both the preview and the code.',
    variant: 'Variant', size: 'Size', reset: 'Reset',
    variants: {primary: 'Primary', secondary: 'Secondary', ghost: 'Ghost', danger: 'Danger'},
    sizes: {sm: 'Small', md: 'Medium', lg: 'Large'},
    toggles: {disabled: 'Disabled', loading: 'Loading', fullWidth: 'Full width'},
  },
};
const toggleNames = ['disabled', 'loading', 'fullWidth'] as const;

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

// Customize only the React defaults block; the rest is the checked-in example.
function withOptions(source: string, format: (options: ButtonExampleOptions) => string[], options: ButtonExampleOptions) {
  const newline = source.includes('\r\n') ? '\r\n' : '\n';
  return source.replace(format(defaultButtonExampleOptions).join(newline), format(options).join(newline));
}

export function ButtonGuide() {
  const id = useId();
  const {framework} = useDocsFramework();
  const [options, setOptions] = useState(defaultButtonExampleOptions);
  const [resetVersion, setResetVersion] = useState(0);

  function update<K extends keyof ButtonExampleOptions>(name: K, value: ButtonExampleOptions[K]) {
    setOptions(previous => ({...previous, [name]: value}));
  }

  function reset() {
    setOptions(defaultButtonExampleOptions);
    setResetVersion(previous => previous + 1);
  }

  function example(english: boolean): NonNullable<ComponentGuide['example']['english']> {
    const copy = english ? labels.english : labels.persian;
    const Preview = english ? ButtonEnglishExample : ButtonExample;
    return {
      controls: framework === 'React' && <div className="ref-docs-example-controls" role="group" aria-labelledby={id}
        lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}>
        <h3 id={id}>{copy.title}</h3>
        <p className="ref-lead">{copy.description}</p>
        <div className="ref-docs-example-selects">
          <ButtonOptionSelect label={copy.variant} name="variant" choices={copy.variants} value={options.variant}
            onChange={value => update('variant', value)} />
          <ButtonOptionSelect label={copy.size} name="size" choices={copy.sizes} value={options.size}
            onChange={value => update('size', value)} />
        </div>
        <div className="ref-docs-example-toggles">
          {toggleNames.map(name => <label key={name}>
            <Choice name={name} checked={options[name]} onChange={event => update(name, event.currentTarget.checked)} />
            {copy.toggles[name]}
          </label>)}
          <Button variant="ghost" size="lg" onClick={reset}><RefIcon name="reset" />{copy.reset}</Button>
        </div>
      </div>,
      preview: <div className="ref-docs-button-example"><Preview key={resetVersion} options={options} /></div>,
      snippets: [
        {framework: 'React', code: withOptions(english ? englishReactSource : reactSource, reactOptions, options)},
        {framework: 'Angular', code: english ? englishAngularSource : angularSource},
      ],
    };
  }

  return <DocsComponentGuide guide={{...buttonGuide, example: {
    ...example(false),
    english: example(true),
  }}} />;
}
