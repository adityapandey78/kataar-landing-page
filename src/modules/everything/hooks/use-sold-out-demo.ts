'use client';

import { useState } from 'react';
import { SOUND } from '@/common/constants/sounds';
import { followScroll, stopFollowingOnClick } from '@/common/helpers/scroll-animation';
import { playSound } from '@/common/helpers/sound';
import { useInterval } from '@/common/hooks/use-interval';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import { SOLD_OUT_STAGE } from '@/modules/everything/constants/sold-out-stage';

const NEXT_STAGE_MS = 600;
const STAGES_BEGIN_AT = [0.35, 0.5, 0.7];

/** The scroll plays it until somebody presses the button. */
export const useSoldOutDemo = () => {
  const [stage, setStage] = useState<number>(SOLD_OUT_STAGE.EMAIL_SENT);
  const [isAlertOn, setIsAlertOn] = useState(false);
  const sceneRef = useScrollScene<HTMLElement>(
    (section) => {
      const stretch = { trigger: section, start: 'top 60%', end: 'bottom 90%' };
      const scroll = followScroll(stretch, (progress) =>
        setStage(STAGES_BEGIN_AT.filter((begin) => progress > begin).length),
      );
      stopFollowingOnClick(scroll, section.querySelector('.scene-controls')!);
    },
    () => setStage(SOLD_OUT_STAGE.EMAIL_SENT),
  );
  const isPlaying = isAlertOn && stage < SOLD_OUT_STAGE.EMAIL_SENT;
  useInterval(NEXT_STAGE_MS, isPlaying, () => setStage(stage + 1));

  const toggleAlert = () => {
    setIsAlertOn(!isAlertOn);
    setStage(SOLD_OUT_STAGE.FULL);
    playSound(isAlertOn ? SOUND.DROP : SOUND.SEAT);
  };
  return { sceneRef, stage, isAlertOn, isPlaying, toggleAlert };
};
