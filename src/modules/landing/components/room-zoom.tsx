'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useRef } from 'react';
import { formatCount } from '@/common/helpers/format';
import { Ground, SEATS_OF_THE_GROUND as seatCount } from '@/modules/landing/helpers/ground';
import { useScrollScene, whereHeld } from '@/modules/landing/hooks/use-scroll-scene';

const STEPS = 1_000;
/** A phone has fewer pixels to scroll than a slider could have steps. */
const STEP = 10;
/** Of the held scene. The rest of it is for looking at the whole ground. */
const PLAYED = 0.92;
const ALL = `All ${formatCount(seatCount)} seats. Bring a microphone.`;

/** One drawing, from a few chairs to a whole cricket ground, with the words on the pitch. */
export function RoomZoom() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const words = useRef<HTMLParagraphElement>(null);
  const scrolled = useRef<ScrollTrigger>(null);
  const ground = useRef<Ground>(null);

  /** From 0, up close, to 1. It comes with every frame, so it goes past React. */
  const show = (far: number) => {
    ground.current ??= new Ground(canvas.current!);
    const inView = ground.current.show(far);
    const said = far === 1 ? ALL : `${formatCount(inView)} seats in view`;
    words.current!.textContent = said;
    slider.current!.value = String(Math.round(far * STEPS));
    slider.current!.setAttribute('aria-valuetext', said);
  };

  const scene = useScrollScene<HTMLDivElement>(
    (hold, { scrub }) => {
      const camera = { far: 0 };
      const draw = () => show(camera.far);
      const back = gsap.timeline({
        onUpdate: draw,
        scrollTrigger: { trigger: hold, start: whereHeld(hold), end: 'bottom bottom', scrub, onRefresh: ({ isActive }) => isActive && draw() },
      });
      back.to(camera, { far: 1, duration: PLAYED }).set({}, {}, 1);
      scrolled.current = back.scrollTrigger!;
      // Before anybody sees it, and as early as there is time to make the picture of all of it
      ScrollTrigger.create({ trigger: hold, start: 'top bottom+=100%', end: 'bottom top', onRefresh: ({ isActive }) => isActive && draw(), onEnter: draw, onEnterBack: draw });
      return () => {
        scrolled.current = null;
        ground.current?.stop();
        ground.current = null;
      };
    },
    () => {
      const watcher = new ResizeObserver(() => show(Number(slider.current!.value) / STEPS));
      watcher.observe(canvas.current!);
      return () => watcher.disconnect();
    },
  );

  /** The slider takes the page along, so the two never disagree. */
  const slide = (far: number) => {
    const scroll = scrolled.current;
    if (!scroll) return show(far);
    // All the way, and no rounding on it
    scroll.scroll(scroll.start + (scroll.end - scroll.start) * far * (far === 1 ? 1 : PLAYED));
    ScrollTrigger.update();
    scroll.getTween()?.progress(1);
  };

  return (
    <div ref={scene} className="dusk hold" style={{ '--hold': 0.75 } as CSSProperties}>
      <section aria-labelledby="ground-title" data-stop className="full ground">
        <canvas ref={canvas}>A few chairs, then the whole ground around them: {formatCount(seatCount)} seats, each one drawn.</canvas>
        <div className="ground-words">
          <p aria-hidden className="display figures ground-count">
            {formatCount(seatCount)}
          </p>
          <h2 id="ground-title" className="headline">
            Draw the room you've got.
          </h2>
          <p className="say">From a few chairs to a stadium: rows, sections, standing areas. No seats? Just give us a number.</p>
        </div>
        <div className="ground-zoom">
          <label className="flex items-center gap-4 font-bold">
            Up close
            <input
              ref={slider}
              type="range"
              min="0"
              max={STEPS}
              step={STEP}
              defaultValue={STEPS}
              aria-label="How far back?"
              aria-valuetext={ALL}
              className="land-range"
              onChange={({ target }) => slide(Number(target.value) / STEPS)}
            />
            Whole ground
          </label>
          <p ref={words} aria-hidden className="figures text-center font-bold">
            {ALL}
          </p>
        </div>
      </section>
    </div>
  );
}
