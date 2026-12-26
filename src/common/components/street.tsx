import type { ReactNode } from 'react';
import '@/common/components/street.css';

export const Street = ({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div aria-hidden className={`street ${className}`}>
    <div className="street-wall" />
    <div className="street-pavement" />
    {children}
  </div>
);
