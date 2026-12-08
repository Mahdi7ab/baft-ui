import React, {useEffect, useRef} from 'react';
import {Dialog as BaftDialog} from '../react/feedback/dialog';
import {Button, Select} from '../react/primitives';
import {normalizeDensity, normalizeDirection, normalizeFont, normalizeTextSize, normalizeTheme, type AppearancePreferences} from './appearance';
import {normalizePalette, palettes} from './palettes';
import type {AppLanguage} from './workspace-navigation';
import {RefIcon} from './ref-icon';
import googleSansLicense from '../styles/fonts/google-sans/OFL.txt?url&no-inline';

export const appearanceTitle = 'تنظیمات ظاهر';

interface AppearancePanelProps {
  english?: boolean;
  onLanguageChange?: (language: AppLanguage) => void;
  preferences: AppearancePreferences;
  onChange: <K extends keyof AppearancePreferences>(key: K, value: AppearancePreferences[K]) => void;
  onReset: () => void;
  onClose?: () => void;
  paletteRef?: React.Ref<HTMLSelectElement>;
}

export function AppearancePanel({english = false, onLanguageChange, preferences: {palette, theme, direction, font, textSize, density}, onChange, onReset, onClose, paletteRef}: AppearancePanelProps) {
  const t = (en: string, fa: string) => english ? en : fa;
  return <div className="ref-appearance-panel">
    <p className="ref-appearance-note">{t('Changes apply immediately and are saved in this browser.', 'تغییرات همان لحظه اعمال و در همین مرورگر ذخیره می‌شوند.')}</p>
    <div className="settings">
      <fieldset>
        <legend>{t('Color and display', 'رنگ و نمایش')}</legend>
        <label>
          <span className="ref-icon-label"><RefIcon name="palette" />{t('Color palette', 'پالت رنگی')}</span>
          <Select ref={paletteRef} name="palette" value={palette} onChange={event => onChange('palette', normalizePalette(event.target.value))}>
            {Object.entries(palettes).map(([value, label]) => <option key={value} value={value}>{english ? {blue: 'Blue', jade: 'Jade', plum: 'Plum', clay: 'Clay', drive: 'Drive'}[value] : label}</option>)}
          </Select>
        </label>
        <label>
          <span className="ref-icon-label"><RefIcon name={theme === 'system' ? 'display' : theme === 'dark' ? 'moon' : 'sun'} />{t('Display mode', 'حالت نمایش')}</span>
          <Select name="theme" value={theme} onChange={event => onChange('theme', normalizeTheme(event.target.value))}>
            <option value="light">{t('Light', 'روشن')}</option>
            <option value="dark">{t('Dark', 'تیره')}</option>
            <option value="system">{t('System', 'مطابق سیستم')}</option>
          </Select>
        </label>
      </fieldset>
      <fieldset>
        <legend>{t('Text and layout', 'متن و چیدمان')}</legend>
        {onLanguageChange && <label>
          <span className="ref-icon-label"><RefIcon name="chat" />{t('Language', 'زبان')}</span>
          <Select name="language" value={english ? 'en' : 'fa'} onChange={event => onLanguageChange(event.target.value === 'fa' ? 'fa' : 'en')}>
            <option value="en" lang="en">English</option>
            <option value="fa" lang="fa">فارسی</option>
          </Select>
        </label>}
        <label>
          <span className="ref-icon-label"><RefIcon name={direction === 'rtl' ? 'textRtl' : 'textLtr'} />{t('Direction', 'جهت چیدمان')}</span>
          <Select name="direction" value={direction} onChange={event => onChange('direction', normalizeDirection(event.target.value))}>
            <option value="rtl">{t('Right to left', 'راست‌به‌چپ')}</option>
            <option value="ltr">{t('Left to right', 'چپ‌به‌راست')}</option>
          </Select>
        </label>
        <label>
          <span className="ref-icon-label"><RefIcon name="font" />{t('Persian font', 'فونت فارسی')}</span>
          <Select name="font" value={font} onChange={event => onChange('font', normalizeFont(event.target.value))}>
            <option value="vazir">{t('Vazir', 'وزیر')}</option>
            <option value="system">{t('System font', 'فونت سیستم')}</option>
          </Select>
        </label>
        <label>
          <span className="ref-icon-label"><RefIcon name="font" />{t('Text size', 'اندازهٔ متن')}</span>
          <Select name="text-size" value={textSize} onChange={event => onChange('textSize', normalizeTextSize(event.target.value))}>
            <option value="standard">{t('Default', 'پیش‌فرض')}</option>
            <option value="large">{t('Large', 'بزرگ')}</option>
            <option value="extra-large">{t('Extra large', 'خیلی بزرگ')}</option>
          </Select>
        </label>
        <label>
          <span className="ref-icon-label"><RefIcon name="list" />{t('Density', 'تراکم محتوا')}</span>
          <Select name="density" value={density} onChange={event => onChange('density', normalizeDensity(event.target.value))}>
            <option value="standard">{t('Standard', 'معمولی')}</option>
            <option value="compact">{t('Compact', 'فشرده')}</option>
          </Select>
        </label>
      </fieldset>
    </div>
    {english && <p className="ref-appearance-note"><a href={googleSansLicense} download="Google-Sans-OFL.txt">Google Sans font license</a></p>}
    <div className="ref-appearance-actions">
      <Button className="ref-appearance-reset" variant="ghost" onClick={onReset}><RefIcon name="reset" />{t('Reset defaults', 'بازنشانی پیش‌فرض‌ها')}</Button>
      {onClose && <Button className="ref-appearance-close" onClick={onClose}><RefIcon name="checkmark" />{t('Done', 'تمام')}</Button>}
    </div>
  </div>;
}

export function AppearanceDialog({onClose, ...props}: AppearancePanelProps & {onClose: () => void}) {
  const palette = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    // DialogFrame opens in its effect; prefer the first setting over the scroll region.
    palette.current?.focus({preventScroll: true});
  }, []);
  return <BaftDialog title={props.english ? 'Appearance' : appearanceTitle} onDismiss={onClose} showClose={false}>
    <AppearancePanel {...props} onClose={onClose} paletteRef={palette} />
  </BaftDialog>;
}
