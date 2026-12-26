import type { ReactNode } from 'react';
import type { Ground } from '@/common/constants/ground';
import '@/common/components/message-page.css';

export const MessagePage = ({
  ground,
  title,
  text,
  picture,
  children,
}: {
  ground: Ground;
  title: string;
  text: string;
  picture?: ReactNode;
  children: ReactNode;
}) => (
  <main className={`${ground} message-page`}>
    <div className="page-width">
      <h1 className="display">{title}</h1>
      <p className="lead">{text}</p>
      {children}
    </div>
    {picture}
  </main>
);
