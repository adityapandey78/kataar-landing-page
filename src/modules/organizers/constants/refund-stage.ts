import type { ValueOf } from '@/common/types/value-of';

export const REFUND_STAGE = {
  /** Nothing is pressed yet, and the scroll plays it. */
  SCROLLING: 'scrolling',
  ASKED: 'asked',
  KEPT: 'kept',
  CONFIRMED: 'confirmed',
} as const;
export type RefundStage = ValueOf<typeof REFUND_STAGE>;
