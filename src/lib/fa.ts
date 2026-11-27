const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

/** Persian digits for explanatory UI text. Never use this on code. */
export function fa(value: number | string): string {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)])
}

/** Two-digit chapter number in Persian digits: ۰۰ … ۰۷ */
export function faPad(value: number): string {
  return fa(String(value).padStart(2, '0'))
}

export function faPercent(value: number): string {
  return `${fa(Math.round(value))}٪`
}
