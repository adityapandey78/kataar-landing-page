import type { ValueOf } from '@/common/types/value-of';

export const PAYMENT_METHOD = { CASH: 'Cash', UPI: 'UPI', CARD: 'Card' } as const;
export type PaymentMethod = ValueOf<typeof PAYMENT_METHOD>;
export const PAYMENT_METHODS = Object.values(PAYMENT_METHOD);
