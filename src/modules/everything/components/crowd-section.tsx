import type { ReactNode } from 'react';
import { Crowd } from '@/modules/everything/components/crowd';
import type { CrowdProps } from '@/modules/everything/types/components';

export const CrowdSection = ({
  id,
  children,
  ...crowd
}: CrowdProps & { id?: string; children: ReactNode }) => (
  <div id={id} data-rope-side={crowd.ropeSide} className={`${crowd.ground} crowd-section`}>
    {children}
    <Crowd {...crowd} />
  </div>
);

export const TitledCrowdSection = ({ title, ...crowd }: CrowdProps & { title: string }) => {
  const titleId = `crowd-${crowd.firstGuest}`;
  return (
    <section
      aria-labelledby={titleId}
      data-rope-side={crowd.ropeSide}
      className={`${crowd.ground} crowd-section`}
    >
      <h2 id={titleId} className="page-width headline crowd-section-title">
        {title}
      </h2>
      <Crowd {...crowd} />
    </section>
  );
};
