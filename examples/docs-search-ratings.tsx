import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Search from './docs-forms/search-input';
import SearchEn from './docs-forms/search-input.en';
import SearchReact from './docs-forms/search-input.tsx?raw';
import SearchReactEn from './docs-forms/search-input.en.tsx?raw';
import SearchAngular from './docs-forms/search-input.component.ts?raw';
import SearchAngularEn from './docs-forms/search-input.en.component.ts?raw';
import Rating from './docs-display/rating-distribution';
import RatingEn from './docs-display/rating-distribution.en';
import RatingReact from './docs-display/rating-distribution.tsx?raw';
import RatingReactEn from './docs-display/rating-distribution.en.tsx?raw';
import RatingAngular from './docs-display/rating-distribution.component.ts?raw';
import RatingAngularEn from './docs-display/rating-distribution.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string, display = false): ComponentGuide['example']['english'] =>
  ({preview: <div className={display ? 'ref-docs-display-example' : 'ref-docs-form-example'}><Preview/></div>, snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] => ({name, values, description, descriptionEn});
const search = [row('label / placeholder / hint / locale', 'string', 'برچسب، راهنما و زبان فیلد را تعیین کنید.', 'Set the label, placeholder, hint and locale.'),
  row('disabled / name', 'boolean / string', 'وضعیت غیرفعال و نام فیلد فرم را تعیین کنید.', 'Set the disabled state and form field name.')];
const searchValue = (name: string) => row(name, 'string / event', 'متن جست‌وجو را از رویداد تغییر دریافت کنید.', 'Read the query through the change event.');
const rating = [row('counts', 'readonly number[]', 'تعداد امتیازها را از یک ستاره تا بیشترین امتیاز وارد کنید.', 'Provide counts from one star through the maximum rating.'),
  row('selectable / selectedRating', 'boolean / number | null', 'برای فیلتر اختیاری، انتخاب و مقدار آن را کنترل کنید.', 'Enable optional filtering and control the selected rating.'),
  row('selectedRatingChange', 'event', 'انتخاب یا پاک‌شدن فیلتر را دریافت کنید.', 'Receive the selected rating or null when cleared.'),
  row('label / locale / dir', 'string', 'عنوان، زبان و جهت نمایش را تعیین کنید.', 'Set the title, locale and reading direction.')];
export const searchInputGuide: ComponentGuide = {
  usage: 'برای جست‌وجوی محلی یا سمت سرور، متن فیلد را به وضعیت برنامه متصل کنید. دکمهٔ پاک‌کردن و کلید گریز متن را پاک می‌کنند.',
  accessibility: 'فیلد برچسب آشکار دارد. دکمهٔ پاک‌کردن فوکوس را به فیلد برمی‌گرداند.',
  example: {...example(Search, SearchReact, SearchAngular), english: example(SearchEn, SearchReactEn, SearchAngularEn)},
  frameworkApi: {React: {component: 'BaftSearchInput', members: [...search, searchValue('value / onValueChange')]}, Angular: {component: 'BaftSearchInputComponent', selector: 'baft-search-input', members: [...search, searchValue('value / valueChange')]},
    Vue: {component: 'BaftSearchInput', members: [...search, row('modelValue / update:modelValue', 'string / event', 'از v-model برای متن استفاده کنید.', 'Bind the query with v-model.')]}},
};
export const ratingDistributionGuide: ComponentGuide = {
  usage: 'تعداد امتیازها، میانگین و سهم هر امتیاز را نمایش دهید. در حالت انتخابی می‌توان یک امتیاز را برای فیلتر برگزید.',
  accessibility: 'تعداد و درصد کنار هر نوار خوانده می‌شوند. دکمه‌های فیلتر وضعیت انتخاب‌شده را اعلام می‌کنند.',
  example: {...example(Rating, RatingReact, RatingAngular, true), english: example(RatingEn, RatingReactEn, RatingAngularEn, true)},
  frameworkApi: {React: {component: 'BaftRatingDistribution', members: [rating[3], rating[0], rating[1], {...rating[2], name: 'onSelectedRatingChange'}]}, Angular: {component: 'BaftRatingDistributionComponent', selector: 'baft-rating-distribution', members: rating},
    Vue: {component: 'BaftRatingDistribution', members: [rating[3], rating[0], rating[1], row('update:selectedRating', 'event', 'از v-model:selected-rating استفاده کنید.', 'Bind the selection with v-model:selected-rating.')]}},
};
