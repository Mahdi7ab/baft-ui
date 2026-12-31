import{r as d,j as r,F as c,I as l,B as o,R as a,b as m}from"./index-DVBAIjbM.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import"./index-wueXaWri.js";function u(){const[t,s]=d.useState("");function i(e){e.preventDefault();const n=new FormData(e.currentTarget);s(String(n.get("orderNumber")??""))}return r.jsxs("form",{onSubmit:i,children:[r.jsx(c,{label:"شمارهٔ سفارش",hint:"مثلاً ۱۰۲۴",required:!0,children:e=>r.jsx(l,{...e,name:"orderNumber",inputMode:"numeric"})}),r.jsx(o,{type:"submit",children:"نمایش شماره"}),r.jsx("p",{role:"status",children:t&&r.jsxs(r.Fragment,{children:["شمارهٔ واردشده: ",r.jsx("bdi",{children:t})]})})]})}const x=`import {useState, type FormEvent} from 'react';\r
import {Button, FormField, Input} from '../react';\r
import '../styles/tokens.css';\r
import '../styles/react.css';\r
\r
export default function FirstOrderForm() {\r
  const [orderNumber, setOrderNumber] = useState('');\r
\r
  function submit(event: FormEvent<HTMLFormElement>) {\r
    event.preventDefault();\r
    const data = new FormData(event.currentTarget);\r
    setOrderNumber(String(data.get('orderNumber') ?? ''));\r
  }\r
\r
  return (\r
    <form onSubmit={submit}>\r
      <FormField label="شمارهٔ سفارش" hint="مثلاً ۱۰۲۴" required>\r
        {attrs => <Input {...attrs} name="orderNumber" inputMode="numeric" />}\r
      </FormField>\r
      <Button type="submit">نمایش شماره</Button>\r
      <p role="status">\r
        {orderNumber && <>شمارهٔ واردشده: <bdi>{orderNumber}</bdi></>}\r
      </p>\r
    </form>\r
  );\r
}\r
`;function f(){return r.jsxs("div",{className:"ref-guide",children:[r.jsxs("p",{className:"ref-lead",children:["با ",r.jsx("bdi",{lang:"en",children:"FormField"}),"، ",r.jsx("bdi",{lang:"en",children:"Input"})," و ",r.jsx("bdi",{lang:"en",children:"Button"})," یک فرم فارسی برای شمارهٔ سفارش بسازید."]}),r.jsxs("section",{"aria-labelledby":"react-source",children:[r.jsx("h2",{id:"react-source",children:"وارد کردن سورس و استایل‌ها"}),r.jsxs("p",{children:["سورس بافت را با همین ساختار پوشه‌ها به پروژهٔ ",r.jsx("bdi",{lang:"en",children:"React"})," خود اضافه کنید. نمونهٔ ",r.jsx("code",{dir:"ltr",children:"examples/first-order-form.tsx"})," از ورودی عمومی ",r.jsx("code",{dir:"ltr",children:"react/index.tsx"})," استفاده می‌کند. اگر فایل نمونه را جابه‌جا می‌کنید، مسیرهای نسبی را هم تغییر دهید."]}),r.jsxs("p",{children:["اول ",r.jsx("code",{dir:"ltr",children:"styles/tokens.css"})," را برای رنگ‌ها، فاصله‌ها و فونت وزیر و سپس ",r.jsx("code",{dir:"ltr",children:"styles/react.css"})," را برای استایل کنترل‌ها وارد کنید. روی ظرف پروژهٔ فارسی، ",r.jsx("code",{dir:"ltr",children:'lang="fa"'})," و ",r.jsx("code",{dir:"ltr",children:'dir="rtl"'})," بگذارید."]})]}),r.jsxs("section",{"aria-labelledby":"react-first-form",children:[r.jsx("h2",{id:"react-first-form",children:"اولین فرم برچسب‌دار"}),r.jsxs("p",{children:["در صفحهٔ خود ",r.jsx("code",{dir:"ltr",children:"<FirstOrderForm />"})," را رندر کنید. در پیش‌نمایش زیر شمارهٔ سفارش را وارد کنید و «نمایش شماره» را بزنید. فرم درخواستی به سرور نمی‌فرستد."]}),r.jsx("div",{className:"ref-guide-preview",children:r.jsx(u,{})}),r.jsx("h3",{children:"کد همین نمونه"}),r.jsx("pre",{dir:"ltr",lang:"en",children:r.jsx("code",{children:x.trimEnd()})}),r.jsxs("p",{children:["ویژگی‌های ",r.jsx("code",{dir:"ltr",children:"attrs"})," را به ",r.jsx("code",{dir:"ltr",children:"Input"})," بدهید تا برچسب و متن راهنما به ورودی وصل شوند و مرورگر اجباری بودن فیلد را بررسی کند."]})]}),r.jsx("p",{className:"ref-guide-back",children:r.jsxs("a",{className:"ref-icon-label",href:m("get-started"),children:[r.jsx(a,{name:"previous",directional:!0}),"بازگشت به شروع کار"]})})]})}export{f as ReactQuickStart};
