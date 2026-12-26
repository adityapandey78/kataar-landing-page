'use client';

import type { CSSProperties } from 'react';
import { Button } from '@/common/components/button';
import { GROUND } from '@/common/constants/ground';
import { formatCount } from '@/common/helpers/format';
import { TEST_BUYER_COUNT, TEST_SEAT_COUNT } from '@/modules/organizers/constants/load-test';
import { useLoadTest } from '@/modules/organizers/hooks/use-load-test';
import '@/modules/organizers/components/load-test.css';

/** The numbers are from `docs/benchmarks/phase-1.md` of the main repository. How the dots move is made up. */
export const LoadTest = () => {
  const { sceneRef, canvasRef, soldCount, replay } = useLoadTest();
  const soldText =
    soldCount === TEST_SEAT_COUNT
      ? `${TEST_SEAT_COUNT} of ${TEST_SEAT_COUNT} sold. 0 sold twice.`
      : `${soldCount} of ${TEST_SEAT_COUNT} sold`;
  return (
    <div
      ref={sceneRef}
      className={`${GROUND.BLACK} pinned pinned-wide`}
      style={{ '--pinned-screens': 0.6 } as CSSProperties}
    >
      <section aria-labelledby="test-title" className="full-height load-test">
        <div className="load-test-picture">
          <canvas ref={canvasRef}>
            {formatCount(TEST_BUYER_COUNT)} dots rush at {TEST_SEAT_COUNT} squares. Each square
            lights up once.
          </canvas>
        </div>
        <div className="page-width load-test-text">
          <h2 id="test-title" className="headline">
            500 seats. None sold twice.
          </h2>
          <div className="lg:pt-2.5">
            <p className="lead">
              In our load test, {formatCount(TEST_BUYER_COUNT)} test buyers went for{' '}
              {TEST_SEAT_COUNT} seats. Exactly {TEST_SEAT_COUNT} were sold. The other buyers took it
              well.
            </p>
            <p className="lead mt-3">
              Watch your own sale live: seats sold, held and free, every few seconds.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Button onClick={replay}>Run it again</Button>
              <p className="figures font-bold max-lg:w-full">{soldText}</p>
            </div>
            <p className="mt-5 max-w-[32rem] text-mute">
              On one laptop, 1,000 buyers at a time, without the waiting room. The numbers are real,
              the picture is drawn.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
