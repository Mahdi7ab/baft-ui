import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Button,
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

function Workbench() {
  const [palette, setPalette] = useState(readPalette);
  const [dark, theme] = useState(false),
    [systemFont, setSystemFont] = useState(false),
    [rtl, dir] = useState(true),
    [state, set] = useState<State>("ready"),
    [filter, search] = useState(""),
    [marked, mark] = useState(false);
  return (
    <main data-palette={palette} className={dark ? "dark" : ""} style={systemFont ? {"--ui-font-fa": "system-ui, sans-serif"} as React.CSSProperties : undefined}>
      <article>
        <header className="intro">
          <h1>
            Baft UI<span lang="fa">بافت</span>
          </h1>
          <p>
            A component workbench for Persian dashboards. Angular and React
            share the same design tokens.
          </p>
        </header>
        <div className="settings">
          <Button
            variant="secondary"
            onClick={() => theme(!dark)}
            aria-pressed={dark}
          >
            Dark theme
          </Button>
          <Button
            variant="secondary"
            onClick={() => dir(!rtl)}
            aria-pressed={rtl}
          >
            Right to left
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
            Preview state{" "}
            <Select
              value={state}
              onChange={(e) => set(e.target.value as State)}
            >
              {["ready", "loading", "empty", "error"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </Select>
          </label>
        </div>
        <section className="preview" dir={rtl ? "rtl" : "ltr"} lang="fa">
          <StatCard
            title="سفارش‌های آماده"
            value="۱۲"
            unit="سفارش"
            state={state}
            onRetry={() => set("ready")}
          >
            <StatusBadge label="آمادهٔ ارسال" tone="success" />
          </StatCard>
          <WidgetShell title="پیگیری سفارش">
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
        </section>
        <div dir={rtl ? "rtl" : "ltr"} lang="fa"><OrderGrid filter={filter} marked={marked} state={state} /><DispatchControls /></div>
        <footer>React implementation · Local sample data only</footer>
      </article>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<Workbench />);
