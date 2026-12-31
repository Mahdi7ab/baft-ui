# شرط‌های رمز عبور و انتخاب زمان آزاد

هر دو کامپوننت در React، Angular و Vue در دسترس‌اند. استایل‌های `styles/tokens.css` و `styles/components.css` را یک بار بارگذاری کنید. برای Angular می‌توانید از `styles/angular-controls.css` و برای Vue از `styles/vue.css` استفاده کنید.

## راهنمای شرط‌های رمز

`BaftPasswordRequirements` مقدار رمز و یک `BaftPasswordPolicy` می‌گیرد. طول پیش‌فرض ۱۲ نویسه است و `minLength` از ۱ تا ۱۲۸ پذیرفته می‌شود. گزینه‌های `requireLetter`، `requireNumber` و `requireSymbol` به‌ترتیب حرف یونیکد، رقم ده‌دهی و نشانه یا نماد را بررسی می‌کنند. طول بر اساس نقاط کد یونیکد محاسبه می‌شود.

به راهنما یک `descriptionId` یکتا بدهید و همان شناسه را در `describedBy` ورودی رمز قرار دهید. در Vue مقدار را با `v-model` و در Angular با فرم یا `valueChange` به‌روز کنید. متن راهنما مقدار رمز را نمایش نمی‌دهد. سیاست و اعتبار رمز را هنگام ثبت در سرور نیز بررسی کنید.

```tsx
const [password, setPassword] = useState('');
const policyId = useId();
return <>
  <BaftPasswordInput label="Password" locale="en" autoComplete="new-password"
    value={password} onValueChange={setPassword} describedBy={policyId}/>
  <BaftPasswordRequirements value={password} locale="en" descriptionId={policyId}
    policy={{minLength: 10, requireNumber: true}}/>
</>;
```

## انتخاب زمان آزاد

`BaftAvailabilityPicker` آرایهٔ `BaftAvailabilitySlot` و شناسهٔ انتخاب‌شده را می‌گیرد. هر عضو دارای `id` یکتا، `date` میلادی با قالب `YYYY-MM-DD` و `time` با قالب `HH:mm` است. ترکیب تاریخ و ساعت نیز باید یکتا باشد. `disabled` زمان را غیرقابل انتخاب می‌کند. حداکثر ۵۰۰ زمان پشتیبانی می‌شود. محدودهٔ تاریخ برابر محدودهٔ تقویم بافت، از سال ۱۲۰۰ تا پایان ۱۵۹۹ هجری شمسی است.

`timeZoneLabel` نام منطقهٔ زمانی زمان‌های ارائه‌شده است. تبدیل منطقهٔ زمانی و تغییر ساعت فصلی را پیش از ساخت آرایه در برنامه مدیریت کنید. `calendar` فقط تقویم نمایش را تغییر می‌دهد. پیش‌فرض برای فارسی شمسی و برای زبان‌های دیگر میلادی است. خروجی شناسه است و مقدار تاریخ و ساعت را تغییر نمی‌دهد.

در React از `value` و `onValueChange`، در Vue از `v-model` و در Angular از `formControl` یا `value` و `valueChange` استفاده کنید. با `name` می‌توانید شناسه را در فرم بومی ارسال کنید. اگر انتخاب قبلی حذف یا غیرفعال شود، پیام هشدار نمایش داده می‌شود و کاربر می‌تواند زمان دیگری برگزیند. موجود بودن زمان را پیش از ثبت رزرو در سرور دوباره بررسی کنید.

```tsx
const slots = [
  {id: 'morning', date: '2026-04-06', time: '09:00'},
  {id: 'noon', date: '2026-04-06', time: '11:30', disabled: true},
];
const [selected, setSelected] = useState<string | null>(null);
return <BaftAvailabilityPicker label="Appointments" locale="en" timeZoneLabel="Tehran"
  name="appointment" slots={slots} value={selected} onValueChange={setSelected}/>;
```
