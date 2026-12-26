import type { PaymentSlipProps } from '@/common/types/components';
import '@/common/components/payment-slip.css';

export const PaymentSlip = ({ lines, total }: PaymentSlipProps) => (
  <div className="payment-slip receipt-paper">
    {[...lines, total].map(([label, amount]) => (
      <p key={label}>
        <span>{label}</span>
        <span className="figures">{amount}</span>
      </p>
    ))}
  </div>
);
