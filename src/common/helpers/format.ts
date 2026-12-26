const LOCALE = 'en-IN';
const COUNT_FORMAT = new Intl.NumberFormat(LOCALE);
const RUPEE_FORMAT = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: 'INR' });

export const formatCount = (count: number): string => COUNT_FORMAT.format(count);

export const formatPaise = (paise: number): string => RUPEE_FORMAT.format(paise / 100);

export const formatCountdown = (seconds: number): string => {
  const secondsLeft = Math.max(0, Math.floor(seconds));
  return `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, '0')}`;
};
