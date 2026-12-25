'use client';

import type { CSSProperties } from 'react';
import { ButtonLink } from '@/common/components/button';
import { Person } from '@/modules/landing/components/person';
import { lookOf } from '@/modules/landing/helpers/crowd';
import { useScene } from '@/modules/landing/hooks/use-scene';

const FIVE = [0, 1, 2, 3, 4];

/** The way to the other page, for somebody the queue is for. */
export function OtherEnd() {
  const [five, played] = useScene<HTMLDivElement>();
  return (
  <section aria-labelledby="other-title" data-stop data-rest className="on-deep relative overflow-clip">
    <div className="wide grid items-end gap-x-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div className="py-16 lg:py-24">
        <h2 id="other-title" className="headline">
          Is the queue for you?
        </h2>
        <p className="say mt-5 max-w-[28rem]">Running a show? Sell your tickets here and keep every buyer's email.</p>
        <ButtonLink href="/organizers" className="land-paper mt-7">
          Sell tickets
        </ButtonLink>
      </div>
      <div ref={five} data-scene={played} aria-hidden className="waiting">
        {FIVE.map((person) => (
          <span key={person} style={{ '--i': person } as CSSProperties}>
            <Person look={lookOf(person + 2, 'deep')} />
          </span>
        ))}
      </div>
    </div>
  </section>
  );
}

