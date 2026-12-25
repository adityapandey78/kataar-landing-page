'use client';

import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react';
import { between, type Camera } from '@/common/helpers/camera';
import { formatCount } from '@/common/helpers/format';
import { type PlacedSection, seatPosition } from '@/common/helpers/seat-geometry';
import { stadium } from '@/modules/landing/helpers/stadium';
import { notReached, useScene } from '@/modules/landing/hooks/use-scene';

const STEPS = 1_000;
const PULL_BACK_MS = 2_800;
const INKS: Record<string, string> = { Lower: '#f8f3ea', Club: '#ffb84d', Upper: '#f8b617' };
const SEAT = 0.88;
/** The ground is a little wider than the screen, so that it has no edge. */
const WIDER = 1.08;
/** Across a few chairs of the front row. */
const CHAIRS_ACROSS = 11;
const FRONT_ROW = 72;
const { sections, seatCount } = stadium();

const RADIUS = Math.max(...sections.map(({ box }) => box.bottom));

interface Block {
  chairs: Path2D;
  /** x and y of every seat. */
  places: number[];
}

function blockOf({ placement, rows }: PlacedSection): Block {
  const chairs = new Path2D();
  const places: number[] = [];
  rows.forEach((row, r) => {
    for (let seat = 0; seat < row.seats; seat++) {
      const { x, y, rotation } = seatPosition(placement, rows, r, seat);
      const [cos, sin] = [(Math.cos(rotation) * SEAT) / 2, (Math.sin(rotation) * SEAT) / 2];
      chairs.moveTo(x - cos + sin, y - sin - cos);
      chairs.lineTo(x + cos + sin, y + sin - cos);
      chairs.lineTo(x + cos - sin, y + sin + cos);
      chairs.lineTo(x - cos - sin, y - sin + cos);
      chairs.closePath();
      places.push(x, y);
    }
  });
  return { chairs, places };
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

/** One drawing, from a few chairs to a whole cricket ground, with the words on the pitch. */
export function RoomZoom() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const blocks = useRef(new Map<string, Block>());
  const [frame, scene] = useScene<HTMLDivElement>();
  const [zoom, setZoom] = useState(STEPS);
  const [inView, setInView] = useState(seatCount);
  const touched = useRef(false);
  const latest = useRef(zoom);

  const draw = useCallback((at: number) => {
    const element = canvas.current;
    const paint = element?.getContext('2d');
    if (!element || !paint) return;
    const pixels = Math.min(devicePixelRatio, 2);
    const view = { width: element.clientWidth, height: element.clientHeight };
    if (element.width !== Math.round(view.width * pixels)) element.width = Math.round(view.width * pixels);
    if (element.height !== Math.round(view.height * pixels)) element.height = Math.round(view.height * pixels);
    const front: Camera = { x: 0, y: FRONT_ROW + 2.4, scale: view.width / CHAIRS_ACROSS };
    const whole: Camera = { x: 0, y: 0, scale: (view.width * WIDER) / 2 / RADIUS };
    const { x, y, scale } = between(front, whole, at / STEPS);
    paint.setTransform(1, 0, 0, 1, 0, 0);
    paint.clearRect(0, 0, element.width, element.height);
    paint.setTransform(scale * pixels, 0, 0, scale * pixels, (view.width / 2 - x * scale) * pixels, (view.height / 2 - y * scale) * pixels);
    const [halfWidth, halfHeight] = [view.width / 2 / scale, view.height / 2 / scale];
    let count = 0;
    for (const section of sections) {
      const { id, box } = section;
      if (box.right < x - halfWidth || box.left > x + halfWidth || box.bottom < y - halfHeight || box.top > y + halfHeight) continue;
      // All 50,000 chairs at once would hold up a cheap phone, so a block is made when it first comes into view
      const block = blocks.current.get(id) ?? blockOf(section);
      blocks.current.set(id, block);
      paint.fillStyle = INKS[id.split('-')[0]!]!;
      paint.fill(block.chairs);
      const { places } = block;
      for (let i = 0; i < places.length; i += 2) if (Math.abs(places[i]! - x) < halfWidth && Math.abs(places[i + 1]! - y) < halfHeight) count++;
    }
    setInView(count);
  }, []);

  // It steps back by itself once, and stops as soon as somebody takes the slider
  useEffect(() => {
    if (scene !== 'play') return;
    let request = 0;
    let began: number | null = null;
    const back = (now: number) => {
      if (touched.current) return;
      began ??= now;
      const moment = Math.min(1, (now - began) / PULL_BACK_MS);
      // Before the drawing of this same frame, or the whole ground would flash up first
      latest.current = Math.round(easeInOut(moment) * STEPS);
      setZoom(latest.current);
      if (moment < 1) request = requestAnimationFrame(back);
    };
    request = requestAnimationFrame(back);
    return () => cancelAnimationFrame(request);
  }, [scene]);

  useEffect(() => {
    latest.current = zoom;
    if (notReached(scene)) return;
    const request = requestAnimationFrame(() => draw(latest.current));
    return () => cancelAnimationFrame(request);
  }, [scene, zoom, draw]);

  useEffect(() => {
    if (notReached(scene) || !canvas.current) return;
    const watcher = new ResizeObserver(() => draw(latest.current));
    watcher.observe(canvas.current);
    return () => watcher.disconnect();
  }, [scene, draw]);

  const whole = zoom === STEPS;
  const said = whole ? `All ${formatCount(seatCount)} seats. Bring a microphone.` : `${formatCount(inView)} seats in view`;
  return (
    <section aria-labelledby="ground-title" data-stop className="dusk full ground" ref={frame} data-scene={scene}>
      <canvas ref={canvas}>A few chairs, then the whole ground around them: {formatCount(seatCount)} seats, each one drawn.</canvas>
      <div className="ground-words" style={{ '--far': zoom / STEPS } as CSSProperties}>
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
            type="range"
            min="0"
            max={STEPS}
            value={zoom}
            aria-label="How far back?"
            aria-valuetext={said}
            className="land-range"
            onChange={({ target }) => {
              touched.current = true;
              setZoom(Number(target.value));
            }}
          />
          Whole ground
        </label>
        <p aria-hidden className="figures text-center font-bold">
          {said}
        </p>
      </div>
    </section>
  );
}
