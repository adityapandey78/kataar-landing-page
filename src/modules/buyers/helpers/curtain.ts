import type { StageSize } from '@/modules/buyers/types/helpers';

/** Of the drawing of the curtain K. */
export const CURTAIN_TOP = 4;
export const CURTAIN_HEIGHT = 88;

const CLOTH_COUNT = 3;
const GAP_BETWEEN_CLOTHS = 0.8;

const round = (value: number) => Math.round(value * 100) / 100;

/** The three cloths of the logo, point for point, but hanging straight and side by side over the whole stage. So one turns into the other. */
export const closedCurtainPath = (stage: StageSize): string => {
  const clothWidth = stage.right / CLOTH_COUNT;
  const top = round(stage.top);
  const middle = round((stage.top + stage.bottom) / 2);
  const bottom = round(stage.bottom);
  const straightCloth = `M0 ${top}H${round(clothWidth - GAP_BETWEEN_CLOTHS)}V${bottom}H0Z`;
  const curvedCloth = (cloth: number) => {
    const left = round(cloth * clothWidth);
    const right = round((cloth + 1) * clothWidth - GAP_BETWEEN_CLOTHS);
    return [
      `M${left} ${top}H${right}`,
      `C${right} ${top} ${right} ${middle} ${right} ${middle}`,
      `S${right} ${bottom} ${right} ${bottom}`,
      `H${left}`,
      `C${left} ${bottom} ${left} ${middle} ${left} ${middle}`,
      `S${left} ${top} ${left} ${top}Z`,
    ].join('');
  };
  return straightCloth + curvedCloth(1) + curvedCloth(2);
};

export const foldsPath = ({ right, top, bottom }: StageSize): string =>
  `M0 ${round(top)}H${round(right)}V${round(bottom)}H0Z`;
export const HIDDEN_FOLDS_PATH = `M0 ${CURTAIN_TOP}H0V${CURTAIN_TOP + CURTAIN_HEIGHT}H0Z`;
