import type { PaymentMethod } from '@/modules/everything/constants/payment-method';

export type Till = Readonly<Record<PaymentMethod, number>>;
