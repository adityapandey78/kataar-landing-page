'use client';

import type { CSSProperties } from 'react';
import { GROUND } from '@/common/constants/ground';
import { formatCount } from '@/common/helpers/format';
import { STADIUM_SEAT_COUNT } from '@/modules/organizers/helpers/stadium';
import {
  ALL_SEATS_TEXT,
  SLIDER_MAX,
  useStadiumZoom,
} from '@/modules/organizers/hooks/use-stadium-zoom';
import '@/modules/organizers/components/stadium-zoom.css';

/** A phone has fewer pixels to scroll than a slider could have steps. */
const SLIDER_STEP = 10;

export const StadiumZoom = () => {
  const { sceneRef, canvasRef, sliderRef, seatCountRef, zoomTo } = useStadiumZoom();
  return (
    <div
      ref={sceneRef}
      className={`${GROUND.BLUE} pinned`}
      style={{ '--pinned-screens': 0.75 } as CSSProperties}
    >
      <section aria-labelledby="stadium-title" className="full-height stadium">
        <canvas ref={canvasRef}>
          A few chairs, then the whole ground around them: {formatCount(STADIUM_SEAT_COUNT)} seats,
          each one drawn.
        </canvas>
        <div className="stadium-text">
          <p aria-hidden className="display figures stadium-count">
            {formatCount(STADIUM_SEAT_COUNT)}
          </p>
          <h2 id="stadium-title" className="headline">
            Draw the room you've got.
          </h2>
          <p className="lead">
            From a few chairs to a stadium: rows, sections, standing areas. No seats? Just give us a
            number.
          </p>
        </div>
        <div className="stadium-controls">
          <label className="flex items-center gap-4 font-bold">
            Up close
            <input
              ref={sliderRef}
              type="range"
              min="0"
              max={SLIDER_MAX}
              step={SLIDER_STEP}
              defaultValue={SLIDER_MAX}
              aria-label="How far back?"
              aria-valuetext={ALL_SEATS_TEXT}
              className="range-slider"
              onChange={({ target }) => zoomTo(Number(target.value) / SLIDER_MAX)}
            />
            Whole ground
          </label>
          <p ref={seatCountRef} aria-hidden className="figures text-center font-bold">
            {ALL_SEATS_TEXT}
          </p>
        </div>
      </section>
    </div>
  );
};
