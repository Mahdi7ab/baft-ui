import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BaftAppShell, Button,
  FormField,
  Input,
  Choice,
  Select,
  StatCard,
  StatusBadge,
  ActionCard,
  WidgetShell,
  type State,
} from "../react";
import "../styles/tokens.css";
import "../styles/react.css";
import "./workbench.css";
import { DispatchControls } from './dispatch-controls';
import '../styles/components.css';
import { OrderGrid } from "./order-grid";
import "../styles/colony.css";
import {palettes, normalizePalette, readPalette, savePalette} from './palettes';

import {Gallery} from './gallery';
import {BaftTextEditor} from '../react';
import {groups, pages, pageFromHash} from './routes';

function ReferenceApp() {
  const [note, setNote] = useState('<p>یادداشت تحویل را اینجا بنویسید.</p>');
  const [page, navigate] = useState(() => pageFromHash(location.hash));
  const heading = useRef<HTMLHeadingElement>(null);
  const previous = useRef(page);
  useEffect(() => {
    const changed = () => navigate(pageFromHash(location.hash));
    window.addEventListener('hashchange', changed);
    return () => window.removeEventListener('hashchange', changed);
  }, []);
  useEffect(() => {
    document.title = `${pages[page]} | برنامهٔ مرجع بافت`;
    if (previous.current !== page) { heading.current?.focus(); previous.current = page; }
  }, [page]);
  const [palette, setPalette] = useState(readPalette);
  const [dark, theme] = useState(false),
    [systemFont, setSystemFont] = useState(false),
    [rtl, dir] = useState(true),
    [state, set] = useState<State>("ready"),
    [filter, search] = useState(""),
    [marked, mark] = useState(false);
  return (
    <div className="ref-app" lang="fa" dir={rtl ? 'rtl' : 'ltr'} style={systemFont ? {"--ui-font-fa": "system-ui, sans-serif"} as React.CSSProperties : undefined}>
      <BaftAppShell groups={groups} currentRoute={`#/${page}`} navigationLabel="منوی اصلی" palette={palette}
        theme={dark ? 'dark' : 'light'} onThemeChange={value => theme(value === 'dark')}
        brand={<strong className="ref-brand">بافت <span>میز عملیات سفارش</span></strong>}>
        <article className="ref-content">
          <h1 ref={heading} tabIndex={-1}>{pages[page]}</h1>
          {page === 'gallery' && <Gallery/>}
          {page === 'editor' && <BaftTextEditor label="یادداشت سفارش" value={note} onChange={setNote} showCharacterCount/>}
          {page === 'overview' && <>
            <p className="ref-lead">سفارش‌ها را بررسی کنید و زمان تحویل آن‌ها را هماهنگ کنید.</p>
            <StatCard title="سفارش‌های نمونه" value="۴" unit="سفارش" state={state} onRetry={() => set('ready')}>
              <StatusBadge label="دادهٔ آزمایشی" tone="info" />
            </StatCard>
            <div className="ref-shortcuts">
              <ActionCard href="#/orders" title="پیگیری سفارش‌ها" description="جست‌وجو، مشاهدهٔ جزئیات و دریافت خروجی" />
              <ActionCard href="#/dispatch" title="هماهنگی ارسال" description="انتخاب زمان تحویل، مقصد و اطلاعات تماس" />
            </div>
          </>}
          {page === 'settings' && <WidgetShell title="ظاهر و پیش‌نمایش"><div className="settings">
          <Button
            variant="secondary"
            onClick={() => dir(!rtl)}
            aria-pressed={rtl}
          >
            چیدمان راست‌به‌چپ
          </Button>
          <label lang="fa" dir="rtl">
            تم رنگی
            <Select value={palette} onChange={event => {
              const next = normalizePalette(event.target.value);
              setPalette(next);
              savePalette(next);
            }}>
              {Object.entries(palettes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </Select>
          </label>
          <label lang="fa" dir="rtl">
            فونت فارسی
            <Select value={systemFont ? 'system' : 'vazir'} onChange={e => setSystemFont(e.target.value === 'system')}>
              <option value="vazir">وزیر</option>
              <option value="system">فونت سیستم</option>
            </Select>
          </label>
          <label>
            وضعیت داده‌ها
            <Select
              value={state}
              onChange={(e) => set(e.target.value as State)}
            >
              {["ready", "loading", "empty", "error"].map((s) => (
                <option key={s} value={s}>{{ready:'آماده',loading:'در حال بارگذاری',empty:'خالی',error:'خطا'}[s]}</option>
              ))}
            </Select>
          </label>
          </div></WidgetShell>}
          {page === 'orders' && <>
          <WidgetShell title="فیلتر سفارش‌ها">
            <FormField label="شماره سفارش" hint="برای نمونه ۱۰۲۴ را وارد کنید.">
              {(props) => (
                <Input
                  {...props}
                  value={filter}
                  onChange={(e) => search(e.target.value)}
                />
              )}
            </FormField>
            <label>
              <Choice
                checked={marked}
                onChange={(e) => mark(e.target.checked)}
              />{" "}
              فقط سفارش‌های نشان‌شده
            </label>
            <ActionCard
              title="پاک کردن فیلترها"
              disabled={!filter && !marked}
              onActivate={() => {
                search("");
                mark(false);
              }}
            />
          </WidgetShell>
          <OrderGrid filter={filter} marked={marked} state={state} /></>}
          <div hidden={page !== 'dispatch'}><DispatchControls /></div>
        </article>
      </BaftAppShell>
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<ReferenceApp />);
