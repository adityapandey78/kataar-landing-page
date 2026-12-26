import type { ReactNode } from 'react';
import { Poster } from '@/common/components/poster';
import { CONCERT } from '@/common/constants/example-shows';
import '@/common/components/concert-poster.css';

export const ConcertPoster = ({
  stamp,
  className = '',
  children,
}: {
  stamp?: string;
  className?: string;
  children?: ReactNode;
}) => (
  <div className={`concert-poster ${className}`}>
    <Poster seed={CONCERT.id} name={CONCERT.name} />
    {stamp && <b className="stamp display">{stamp}</b>}
    {children}
  </div>
);
