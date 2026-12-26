'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { formatCount } from '@/common/helpers/format';
import { fillStretch, whenPinned } from '@/common/helpers/scroll-animation';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import { STADIUM_SEAT_COUNT } from '@/modules/organizers/helpers/stadium';
import { StadiumPainter } from '@/modules/organizers/helpers/stadium-painter';

export const SLIDER_MAX = 1_000;
export const ALL_SEATS_TEXT = `All ${formatCount(STADIUM_SEAT_COUNT)} seats. Bring a microphone.`;
const ZOOMED_SHARE = 0.92;

/** The scroll and the slider move the same camera. `distance` goes from 0, up close, to 1. */
export const useStadiumZoom = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sliderRef = useRef<HTMLInputElement>(null);
  const seatCountRef = useRef<HTMLParagraphElement>(null);
  const scrollRef = useRef<ScrollTrigger>(null);
  const painterRef = useRef<StadiumPainter>(null);

  /** It comes with every frame, so it goes past React. */
  const showFrom = (distance: number) => {
    painterRef.current ??= new StadiumPainter(canvasRef.current!);
    const seatsInView = painterRef.current.drawFrom(distance);
    const text = distance === 1 ? ALL_SEATS_TEXT : `${formatCount(seatsInView)} seats in view`;
    seatCountRef.current!.textContent = text;
    sliderRef.current!.value = String(Math.round(distance * SLIDER_MAX));
    sliderRef.current!.setAttribute('aria-valuetext', text);
  };

  const sceneRef = useScrollScene<HTMLDivElement>(
    (scene, { scrub }) => {
      const camera = { distance: 0 };
      const draw = () => showFrom(camera.distance);
      const drawIfActive = ({ isActive }: ScrollTrigger) => {
        if (isActive) {
          draw();
        }
      };
      const zoom = gsap.timeline({
        onUpdate: draw,
        scrollTrigger: {
          trigger: scene,
          start: whenPinned(scene),
          end: 'bottom bottom',
          scrub,
          onRefresh: drawIfActive,
        },
      });
      fillStretch(zoom.to(camera, { distance: 1, duration: ZOOMED_SHARE }));
      scrollRef.current = zoom.scrollTrigger!;
      // Before anybody sees it, and as early as there is time to prepare the picture of all of it
      ScrollTrigger.create({
        trigger: scene,
        start: 'top bottom+=100%',
        end: 'bottom top',
        onRefresh: drawIfActive,
        onEnter: draw,
        onEnterBack: draw,
      });
      return () => {
        scrollRef.current = null;
        painterRef.current?.stop();
        painterRef.current = null;
      };
    },
    () => {
      const canvasSize = new ResizeObserver(() =>
        showFrom(Number(sliderRef.current!.value) / SLIDER_MAX),
      );
      canvasSize.observe(canvasRef.current!);
      return () => canvasSize.disconnect();
    },
  );

  /** The slider takes the page along, so the two never disagree. */
  const zoomTo = (distance: number) => {
    const scroll = scrollRef.current;
    if (!scroll) {
      showFrom(distance);
      return;
    }
    const scrolledShare = distance === 1 ? 1 : distance * ZOOMED_SHARE;
    scroll.scroll(scroll.start + (scroll.end - scroll.start) * scrolledShare);
    ScrollTrigger.update();
    scroll.getTween()?.progress(1);
  };
  return { sceneRef, canvasRef, sliderRef, seatCountRef, zoomTo };
};
