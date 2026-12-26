/** The drawing of the curtain K: 80 wide, from `TOP` down. */
export const TOP = 4;
export const HIGH = 88;

interface Room {
  right: number;
  top: number;
  bottom: number;
}

const CLOTHS = 3;
/** Between two cloths, where the folds behind them show. */
const FOLD = 0.8;
const round = (value: number) => Math.round(value * 100) / 100;

/** The same three cloths as in the logo, point for point, but hanging straight and side by side over the whole room. So one turns into the other. */
export function closedCurtain({ right, top, bottom }: Room): string {
  const wide = right / CLOTHS;
  const [t, m, b] = [top, (top + bottom) / 2, bottom].map(round);
  return Array.from({ length: CLOTHS }, (_, i) => {
    const [l, r] = [round(i * wide), round((i + 1) * wide - FOLD)];
    if (i === 0) return `M${l} ${t}H${r}V${b}H${l}Z`;
    return `M${l} ${t}H${r}C${r} ${t} ${r} ${m} ${r} ${m}S${r} ${b} ${r} ${b}H${l}C${l} ${b} ${l} ${m} ${l} ${m}S${l} ${t} ${l} ${t}Z`;
  }).join('');
}

/** Seen between the cloths while they hang, and gone when they are tied. */
export const foldsBehind = ({ right, top, bottom }: Room): string => `M0 ${round(top)}H${round(right)}V${round(bottom)}H0Z`;
export const FOLDS_GONE = `M0 ${TOP}H0V${TOP + HIGH}H0Z`;
