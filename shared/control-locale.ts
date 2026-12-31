/** Built-in copy is available in Persian and English, including regional English locales. */
export function isEnglishLocale(locale: string) {
  try {return new Intl.Locale(locale).language === 'en';}
  catch {return false;}
}

export function controlLocale(locale = 'fa') {
  try {
    return {fa: new Intl.Locale(locale).language === 'fa', format: new Intl.NumberFormat(locale, {maximumSignificantDigits: 17})};
  } catch {
    return {fa: true, format: new Intl.NumberFormat('fa', {maximumSignificantDigits: 17})};
  }
}
