import { LogoMark } from '@/common/components/logo';
import '@/common/components/email-card.css';

export const EmailCard = ({
  subject,
  text,
  className,
}: {
  subject: string;
  text: string;
  className: string;
}) => (
  <div className={`email-card ${className}`}>
    <LogoMark />
    <b className="display">{subject}</b>
    <p>{text}</p>
  </div>
);
