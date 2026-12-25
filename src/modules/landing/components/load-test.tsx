'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@/common/components/button';
import { formatCount } from '@/common/helpers/format';
import { BUYERS, paintRush, rush, RUSH_MS, SEATS_ON_SALE, soldAt } from '@/modules/landing/helpers/rush';
import { movesLess, notReached, useScene } from '@/modules/landing/hooks/use-scene';

const MOST_PIXELS = { width: 1_200, height: 620 };

/** The load test in `docs/benchmarks/phase-1.md`, as a picture: a dot for every buyer. How they move is made up. */
export function LoadTest() {
  const [frame, scene] = useScene<HTMLDivElement>();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [sold, setSold] = useState(SEATS_ON_SALE);
  const stop = useRef<() => void>(undefined);

  const run = useCallback(() => {
    stop.current?.();
    const still = movesLess();
    const element = canvas.current;
    const paint = element?.getContext('2d');
    if (!element || !paint) return;
    const shrink = Math.min(1, MOST_PIXELS.width / element.clientWidth, MOST_PIXELS.height / element.clientHeight);
    const [width, height] = [Math.round(element.clientWidth * shrink), Math.round(element.clientHeight * shrink)];
    [element.width, element.height] = [width, height];
    const picture = rush(width, height);
    const image = paint.createImageData(width, height);
    const pixels = new Uint32Array(image.data.buffer);
    let began: number | null = null;
    let request = 0;
    const show = (now: number) => {
      began ??= now;
      const moment = still ? 1 : Math.min(1, (now - began) / RUSH_MS);
      paintRush(picture, pixels, moment);
      paint.putImageData(image, 0, 0);
      setSold(soldAt(moment));
      if (moment < 1) request = requestAnimationFrame(show);
    };
    request = requestAnimationFrame(show);
    stop.current = () => cancelAnimationFrame(request);
  }, []);

  useEffect(() => {
    if (notReached(scene)) return;
    run();
    return () => stop.current?.();
  }, [scene, run]);

  const done = sold === SEATS_ON_SALE;
  return (
    <section aria-labelledby="test-title" data-stop data-people={BUYERS} className="night full test">
      <div ref={frame} className="test-picture">
        <canvas ref={canvas}>{formatCount(BUYERS)} dots rush at 500 squares. Each square lights up once.</canvas>
      </div>
      <div className="wide test-words">
        <h2 id="test-title" className="headline">
          500 seats. None sold twice.
        </h2>
        <div className="lg:pt-2.5">
          <p className="say">
            In our load test, {formatCount(BUYERS)} test buyers went for {SEATS_ON_SALE} seats. Exactly {SEATS_ON_SALE} were sold. The other buyers took it well.
          </p>
          <p className="say mt-3">Watch your own sale live: seats sold, held and free, every few seconds.</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button onClick={run}>Run it again</Button>
            <p className="figures font-bold">{done ? `${SEATS_ON_SALE} of ${SEATS_ON_SALE} sold. 0 sold twice.` : `${sold} of ${SEATS_ON_SALE} sold`}</p>
          </div>
          <p className="mt-5 max-w-[32rem] text-mute">On one laptop, 1,000 buyers at a time, without the waiting room. The numbers are real, the picture is drawn.</p>
        </div>
      </div>
    </section>
  );
}
