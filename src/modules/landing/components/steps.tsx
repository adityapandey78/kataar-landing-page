'use client';

import type { CSSProperties, ReactNode } from 'react';
import { useScene } from '@/modules/landing/hooks/use-scene';

interface Step {
  title: string;
  text: string;
  /** Stands on a colour that goes with its place in the strip. */
  picture: ReactNode;
}

interface Props {
  title: string;
  steps: readonly Step[];
  className: string;
  /** How many stand in the queue by now, on the organizers' page. */
  people?: number;
}

/** All of Kataar in four pictures, as a comic strip: each one does its thing after the one before it. */
export function Steps({ title, steps, className, people }: Props) {
  const [strip, played] = useScene<HTMLOListElement>();
  return (
    <section aria-labelledby="steps-title" data-stop data-people={people} className={`${className} full steps`}>
      <h2 id="steps-title" className="wide headline">
        {title}
      </h2>
      <ol ref={strip} data-scene={played} className="wide frames">
        {steps.map(({ title: step, text, picture }, i) => (
          <li key={step} style={{ '--i': i } as CSSProperties}>
            <div aria-hidden className="frame">
              {picture}
            </div>
            <div className="frame-words">
              <span className="display figures">{i + 1}</span>
              <h3 className="display">{step}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
