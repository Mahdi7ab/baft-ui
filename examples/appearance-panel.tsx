import React, {useEffect, useRef} from 'react';
import {Dialog as BaftDialog} from '../react/feedback/dialog';
import {Button, Select} from '../react/primitives';
import {normalizeDensity, normalizeDirection, normalizeFont, normalizeTextSize, normalizeTheme, type AppearancePreferences} from './appearance';
import {normalizePalette, palettes} from './palettes';
import {RefIcon} from './ref-icon';

export const appearanceTitle = 'تنظیمات ظاهر';

interface AppearancePanelProps {
  preferences: AppearancePreferences;
  onChange: <K extends keyof AppearancePreferences>(key: K, value: AppearancePreferences[K]) => void;
  onReset: () => void;
  onClose?: () => void;
  paletteRef?: React.Ref<HTMLSelectElement>;
}

export function AppearancePanel({preferences: {palette, theme, direction, font, textSize, density}, onChange, onReset, onClose, paletteRef}: AppearancePanelProps) {
  return <div className="ref-appearance-panel">
    <p className="ref-appearance-note">تغییرات همان لحظه اعمال و در همین مرورگر ذخیره می‌شوند.</p>
    <div className="settings">
      <fieldset>
        <legend>رنگ و نمایش</legend>
        <label>
          <span className="ref-icon-label"><RefIcon name="palette" />پالت رنگی</span>
          <Select ref={paletteRef} name="palette" value={palette} onChange={event => onChange('palette', normalizePalette(event.target.value))}>
            {Object.entries(palettes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </Select>
        </label>
        <label>
          <span className="ref-icon-label"><RefIcon name={theme === 'system' ? 'display' : theme === 'dark' ? 'moon' : 'sun'} />حالت نمایش</span>
          <Select name="theme" value={theme} onChange={event => onChange('theme', normalizeTheme(event.target.value))}>
            <option value="light">روشن</option>
            <option value="dark">تیره</option>
            <option value="system">مطابق سیستم</option>
          </Select>
        </label>
      </fieldset>
      <fieldset>
        <legend>متن و چیدمان</legend>
        <label>
          <span className="ref-icon-label"><RefIcon name={direction === 'rtl' ? 'textRtl' : 'textLtr'} />جهت چیدمان</span>
          <Select name="direction" value={direction} onChange={event => onChange('direction', normalizeDirection(event.target.value))}>
            <option value="rtl">راست‌به‌چپ</option>
            <option value="ltr">چپ‌به‌راست</option>
          </Select>
        </label>
        <label>
          <span className="ref-icon-label"><RefIcon name="font" />فونت فارسی</span>
          <Select name="font" value={font} onChange={event => onChange('font', normalizeFont(event.target.value))}>
            <option value="vazir">وزیر</option>
            <option value="system">فونت سیستم</option>
          </Select>
        </label>
        <label>
          <span className="ref-icon-label"><RefIcon name="font" />اندازهٔ متن</span>
          <Select name="text-size" value={textSize} onChange={event => onChange('textSize', normalizeTextSize(event.target.value))}>
            <option value="standard">پیش‌فرض</option>
            <option value="large">بزرگ</option>
            <option value="extra-large">خیلی بزرگ</option>
          </Select>
        </label>
        <label>
          <span className="ref-icon-label"><RefIcon name="list" />تراکم محتوا</span>
          <Select name="density" value={density} onChange={event => onChange('density', normalizeDensity(event.target.value))}>
            <option value="standard">معمولی</option>
            <option value="compact">فشرده</option>
          </Select>
        </label>
      </fieldset>
    </div>
    <div className="ref-appearance-actions">
      <Button className="ref-appearance-reset" variant="ghost" onClick={onReset}><RefIcon name="reset" />بازنشانی پیش‌فرض‌ها</Button>
      {onClose && <Button className="ref-appearance-close" onClick={onClose}><RefIcon name="checkmark" />تمام</Button>}
    </div>
  </div>;
}

export function AppearanceDialog({onClose, ...props}: AppearancePanelProps & {onClose: () => void}) {
  const palette = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    // DialogFrame opens in its effect; prefer the first setting over the scroll region.
    palette.current?.focus({preventScroll: true});
  }, []);
  return <BaftDialog title={appearanceTitle} onDismiss={onClose} showClose={false}>
    <AppearancePanel {...props} onClose={onClose} paletteRef={palette} />
  </BaftDialog>;
}
