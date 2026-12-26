'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { prefersReducedMotion } from '@/common/helpers/motion';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import { TEST_SEAT_COUNT } from '@/modules/organizers/constants/load-test';
import { paintRush, planRush, soldCountAt } from '@/modules/organizers/helpers/rush';

const MAX_PICTURE_WIDTH = 1_200;
const MAX_PICTURE_HEIGHT = 620;
const REPLAY_SECONDS = 4;

/** The scroll plays the sale, and `replay` plays it once more by itself. */
export const useLoadTest = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [soldCount, setSoldCount] = useState(TEST_SEAT_COUNT);
  const replayRef = useRef<gsap.core.Tween>(null);
  const showMomentRef = useRef<(moment: number) => void>(undefined);

  /** In a picture as large as the place it has. */
  const preparePicture = () => {
    const canvas = canvasRef.current!;
    const context = canvas.getContext('2d')!;
    const shrink = Math.min(
      1,
      MAX_PICTURE_WIDTH / canvas.clientWidth,
      MAX_PICTURE_HEIGHT / canvas.clientHeight,
    );
    canvas.width = Math.round(canvas.clientWidth * shrink);
    canvas.height = Math.round(canvas.clientHeight * shrink);
    const rush = planRush({ width: canvas.width, height: canvas.height });
    const image = context.createImageData(canvas.width, canvas.height);
    const pixels = new Uint32Array(image.data.buffer);
    return (moment: number) => {
      paintRush(rush, pixels, moment);
      context.putImageData(image, 0, 0);
      setSoldCount(soldCountAt(moment));
    };
  };

  const stopReplay = () => {
    replayRef.current?.kill();
    replayRef.current = null;
  };

  const sceneRef = useScrollScene<HTMLDivElement>(
    (scene, { isWide, scrub }) => {
      const sale = { moment: 0 };
      const draw = () => {
        // Whoever pressed the button watches that one to its end
        if (!replayRef.current) {
          showMomentRef.current?.(sale.moment);
        }
      };
      ScrollTrigger.create({
        trigger: scene,
        start: 'top bottom+=50%',
        end: 'bottom top',
        onRefresh: ({ isActive }) => {
          showMomentRef.current = isActive ? preparePicture() : undefined;
          draw();
        },
        onToggle: ({ isActive }) => {
          stopReplay();
          showMomentRef.current ??= preparePicture();
          if (isActive) {
            draw();
          }
        },
      });
      gsap.to(sale, {
        moment: 1,
        onUpdate: draw,
        scrollTrigger: {
          trigger: scene,
          start: 'top 70%',
          end: isWide ? 'bottom bottom' : 'top top',
          scrub,
        },
      });
      return stopReplay;
    },
    () => {
      const canvasSize = new ResizeObserver(() => preparePicture()(1));
      canvasSize.observe(canvasRef.current!);
      return () => canvasSize.disconnect();
    },
  );

  const replay = () => {
    if (prefersReducedMotion()) {
      return;
    }
    stopReplay();
    const sale = { moment: 0 };
    replayRef.current = gsap.to(sale, {
      moment: 1,
      duration: REPLAY_SECONDS,
      onUpdate: () => showMomentRef.current?.(sale.moment),
    });
  };
  return { sceneRef, canvasRef, soldCount, replay };
};
