import type { ReactNode } from 'react';
import { Poster } from '@/common/components/poster';
import { Mark } from '@/modules/landing/components/logo';
import { UNCLE } from '@/modules/landing/constants';

// What Kataar and its organizers put on paper, for the scenes of several pages.

/** Two sums or more, and what they come to. */
export const Slip = ({ sums, total, className = '' }: { sums: readonly (readonly [what: string, much: string])[]; total: readonly [what: string, much: string]; className?: string }) => (
  <div className={`slip receipt-paper ${className}`}>
    {[...sums, total].map(([what, much]) => (
      <p key={what}>
        <span>{what}</span>
        <span className="figures">{much}</span>
      </p>
    ))}
  </div>
);

export const Mail = ({ subject, begins, className = '' }: { subject: string; begins: string; className?: string }) => (
  <div className={`mail ${className}`}>
    <Mark />
    <b className="display">{subject}</b>
    <p>{begins}</p>
  </div>
);

/** The poster of a concert that sells out on one page and is called off on the others. */
export const UnclesPoster = ({ stamp, className = '', children }: { stamp?: string; className?: string; children?: ReactNode }) => (
  <div className={`bill ${className}`}>
    <Poster seed={UNCLE.id} name={UNCLE.name} />
    {stamp && <b className="stamp display">{stamp}</b>}
    {children}
  </div>
);
