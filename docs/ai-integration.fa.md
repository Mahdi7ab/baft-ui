# اتصال Baft به عامل هوش مصنوعی

Baft از UI SDK برای کنترل‌های قابل مشاهده و از Vercel AI SDK برای گفت‌وگو و فراخوانی ابزار استفاده می‌کند. کنترل‌های معمول React شامل Button، Input و Textarea به UI SDK متصل‌اند. ورودی‌های تخصصی و کامپوننت‌های مرکب را با اکشن‌های میزبان به عامل معرفی کنید. آداپتورهای اختیاری React، Vue و Angular نیز کنترل‌های SDK را ارائه می‌کنند.

## اجرای نمونه

با Node 24 یا جدیدتر، `npm ci` و سپس `npm run dev` را اجرا کنید. در صفحهٔ دمو، پیوند «فضای کار هوش مصنوعی» را باز کنید یا به `#/ai-studio` بروید. دکمهٔ اجرای نمونه، تغییر کنترل‌ها را بدون مدل اجرا می‌کند. برای گفت‌وگوی واقعی، پیش از اجرای سرور متغیر `AI_GATEWAY_API_KEY` را در محیط سرور تنظیم کنید. مدل پیش‌فرض `openai/gpt-4.1` است و با `BAFT_AI_MODEL` تغییر می‌کند. کلید را در متغیرهای عمومی Vite قرار ندهید.

مسیر `/api/baft-ai` در سرور توسعه فعال است. خروجی استاتیک Pages گفت‌وگوی زنده ندارد. برای انتشار، میزبان باید مسیر احراز هویت‌شده با محدودیت نرخ و هزینه، اعتبارسنجی پیام‌ها و کنترل دسترسی سمت سرور فراهم کند. الگوی توسعه در `ai/vite-middleware.ts` قرار دارد.

## کنترل‌ها و پل

پل را پیش از رندر کنترل‌ها بسازید. نمونهٔ React

```tsx
import {createBaftAgent} from './ai/agent';
import {BaftAgentInput, BaftAgentButton} from './react/ai';

const agent = createBaftAgent(step =>
  step.label === 'Project name' ||
  (step.label === 'Save changes' && !!step.confirm && window.confirm(step.confirm))
);

function Settings() {
  const [name, setName] = React.useState('');
  return <>
    <BaftAgentInput aria-label="Project name" value={name} onValueChange={setName} />
    <BaftAgentButton data-agent-confirm="Save project settings?" onClick={() => save(name)}>
      Save changes
    </BaftAgentButton>
  </>;
}

await agent.act({steps: [{ref: 'Project name', action: 'setValue', args: ['Atlas']}]});
```

کد بالا فرض می‌کند `React` و تابع ذخیرهٔ میزبان در دسترس‌اند. `agent.snapshot()` وضعیت و اکشن‌ها را برمی‌گرداند. `agent.query()` برای جست‌وجو و `agent.act()` برای اجرای ترتیبی اکشن‌هاست. اکشن علامت‌خورده با `data-agent-confirm` باید تأیید شود. `data-agent-hidden` کنترل را از دید عامل پنهان می‌کند و `data-agent-secret` مقدار را می‌پوشاند. مجوزهای واقعی را در میزبان و سرور اعمال کنید. در صورت ندادن تابع مجوز به `createBaftAgent`، اکشن‌های نیازمند تأیید رد می‌شوند.

برای Vue از `vue/ai.ts` و برای Angular از `angular/ai.ts` استفاده کنید. این ورودی‌ها کنترل‌ها و دستورهای UI SDK را با نام‌های Baft صادر می‌کنند. کلاس‌های ظاهری Baft را به میزبان کنترل بدهید و از قراردادهای binding همان SDK استفاده کنید. دستورهای Angular شامل `uiInput` و `uiButton` هستند. این ورودی‌های اختیاری برای کنترل‌های تخصصی موجود، اتصال خودکار ایجاد نمی‌کنند.

## اتصال مدل و اکشن‌های میزبان

`ai/tools.ts` ابزارهای `snapshot`، `query` و `act` را برای `streamText` تعریف می‌کند. اجرای آن‌ها در مرورگر و از طریق `useChat` و `addToolOutput` انجام می‌شود. نمونهٔ کامل در `examples/ai-workspace.tsx` است.

برای جدول، فرم CRUD، مسیریابی و عملیات دامنه، اکشن‌های محدود و معتبر تعریف کنید. همان callback مورد استفادهٔ رابط را به اکشن متصل کنید.

```ts
import {z} from 'zod';
import {createBaftActions, defineBaftAction} from './ai/actions';

const actions = createBaftActions({
  setPage: defineBaftAction({
    description: 'Change the order grid page',
    inputSchema: z.object({page: z.number().int().nonnegative()}),
    execute: ({page}) => { setGridPage(page); return {page}; },
  }),
}, name => name === 'setPage' && canViewOrders());

// در مرورگر، پس از دریافت فراخوانی ابزار
const result = await actions.run(toolName, input);
```

`baftHostTools(actions)` از `ai/host-tools.ts` تعریف ابزارهای بدون اجرا را برای سرور می‌سازد. تعریف schema را بدون داده یا کلید محرمانه در سرور نیز نگه دارید. نتیجهٔ `run` را با `addToolOutput` برگردانید. برای عملیات حساس، تابع مجوز باید تأیید کاربر را دریافت کند و سرور مجوز و اعتبار داده را دوباره بررسی کند. از ارسال دادهٔ حساس جدول یا فرم به مدل بدون مجوز میزبان خودداری کنید.
