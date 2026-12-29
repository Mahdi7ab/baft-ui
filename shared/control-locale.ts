export function controlLocale(locale = 'fa') {
  try {
    return {fa: new Intl.Locale(locale).language === 'fa', format: new Intl.NumberFormat(locale, {maximumSignificantDigits: 17})};
  } catch {
    return {fa: true, format: new Intl.NumberFormat('fa', {maximumSignificantDigits: 17})};
  }
}
