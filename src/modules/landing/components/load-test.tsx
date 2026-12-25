'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useRef, useState } from 'react';
import { Button } from '@/common/components/button';
import { formatCount } from '@/common/helpers/format';
import { BUYERS, paintRush, rush, RUSH_MS, SEATS_ON_SALE, soldAt } from '@/modules/landing/helpers/rush';
import { movesLess, useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

const MOST_PIXELS = { width: 1_200, height: 620 };

/** The load test in `docs/benchmarks/phase-1.md`, as a picture: a dot for every buyer. How they move is made up. */
export function LoadTest() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [sold, setSold] = useState(SEATS_ON_SALE);
  const again = useRef<gsap.core.Tween>(null);
  const show = useRef<(moment: number) => void>(undefined);

  /** Draws one moment, in a picture as large as the place it has. */
  const prepare = () => {
    const element = canvas.current!;
    const paint = element.getContext('2d')!;
    const shrink = Math.min(1, MOST_PIXELS.width / element.clientWidth, MOST_PIXELS.height / element.clientHeight);
    const [width, height] = [Math.round(element.clientWidth * shrink), Math.round(element.clientHeight * shrink)];
    [element.width, element.height] = [width, height];
    const picture = rush(width, height);
    const image = paint.createImageData(width, height);
    const pixels = new Uint32Array(image.data.buffer);
    return (moment: number) => {
      paintRush(picture, pixels, moment);
      paint.putImageData(image, 0, 0);
      setSold(soldAt(moment));
    };
  };
  const scene = useScrollScene<HTMLDivElement>(
    (hold, { wide, scrub }) => {
      const sale = { moment: 0 };
      const draw = () => {
        // Whoever pressed the button watches that one to its end
        if (!again.current) show.current?.(sale.moment);
      };
      ScrollTrigger.create({
        trigger: hold,
        start: 'top bottom+=50%',
        end: 'bottom top',
        onRefresh: ({ isActive }) => {
          show.current = isActive ? prepare() : undefined;
          draw();
        },
        onToggle: ({ isActive }) => {
          again.current?.kill();
          again.current = null;
          show.current ??= prepare();
          if (isActive) draw();
        },
      });
      gsap.to(sale, { moment: 1, onUpdate: draw, scrollTrigger: { trigger: hold, start: 'top 70%', end: wide ? 'bottom bottom' : 'top top', scrub } });
      return () => again.current?.kill();
    },
    () => {
      show.current = prepare();
      show.current(1);
    },
  );
  const runAgain = () => {
    if (movesLess()) return;
    again.current?.kill();
    const sale = { moment: 0 };
    again.current = gsap.to(sale, { moment: 1, duration: RUSH_MS / 1_000, onUpdate: () => show.current?.(sale.moment) });
  };

  const done = sold === SEATS_ON_SALE;
  return (
    <div ref={scene} className="night hold hold-wide" style={{ '--hold': 0.6 } as CSSProperties}>
      <section aria-labelledby="test-title" data-stop data-people={BUYERS} className="full test">
        <div className="test-picture">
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
              <Button onClick={runAgain}>Run it again</Button>
              <p className="figures font-bold">{done ? `${SEATS_ON_SALE} of ${SEATS_ON_SALE} sold. 0 sold twice.` : `${sold} of ${SEATS_ON_SALE} sold`}</p>
            </div>
            <p className="mt-5 max-w-[32rem] text-mute">On one laptop, 1,000 buyers at a time, without the waiting room. The numbers are real, the picture is drawn.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
