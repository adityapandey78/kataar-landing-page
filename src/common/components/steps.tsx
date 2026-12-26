'use client';

import type { CSSProperties } from 'react';
import { playFrame } from '@/common/helpers/comic-frame';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import type { StepsProps } from '@/common/types/components';
import '@/common/components/steps.css';

const PLAYED_SHARE = 0.94;
/** Of the strip, for each frame. They overlap: the next one begins before the last one is through. */
const FRAME_SHARE = 0.4;

export const Steps = ({ title, steps, className }: StepsProps) => {
  const stripRef = useScrollScene<HTMLDivElement>((strip, { isWide, scrub }) => {
    const frames = [...strip.querySelectorAll('.frames > li')];
    for (const [index, frame] of frames.entries()) {
      if (!isWide) {
        const stretch = { trigger: frame, start: 'top 85%', end: 'top 35%' };
        playFrame(frame, { stretch, scrub, from: 0, to: 1 });
        continue;
      }
      const stretch = { trigger: strip, start: 'top 60%', end: 'bottom bottom' };
      const from = (index / (frames.length - 1)) * (1 - FRAME_SHARE);
      playFrame(frame, {
        stretch,
        scrub,
        from: from * PLAYED_SHARE,
        to: (from + FRAME_SHARE) * PLAYED_SHARE,
      });
    }
  });
  return (
    <div
      ref={stripRef}
      className={`${className} pinned pinned-wide`}
      style={{ '--pinned-screens': 0.35 } as CSSProperties}
    >
      <section aria-labelledby="steps-title" className="full-height steps">
        <h2 id="steps-title" className="page-width headline">
          {title}
        </h2>
        <ol className="page-width frames">
          {steps.map((step, index) => (
            <li key={step.title}>
              <div aria-hidden className="frame">
                {step.picture}
              </div>
              <div className="frame-text">
                <span className="display figures">{index + 1}</span>
                <h3 className="display">{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};
