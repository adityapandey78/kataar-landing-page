'use client';

import { useState } from 'react';
import { SOUND } from '@/common/constants/sounds';
import { clampShare } from '@/common/helpers/clamp-share';
import { followScroll, stopFollowingOnClick } from '@/common/helpers/scroll-animation';
import { playSound } from '@/common/helpers/sound';
import { useInterval } from '@/common/hooks/use-interval';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import { REFUND_STAGE, type RefundStage } from '@/modules/organizers/constants/refund-stage';

export const REFUND_COUNT = 240;
const REFUNDS_AT_ONCE = 4;
const REFUND_EVERY_MS = 40;
const REFUNDS_FROM = 0.2;
const REFUNDS_TO = 0.9;

/** The scroll plays it until somebody presses a button. */
export const useRefundDemo = () => {
  const [stage, setStage] = useState<RefundStage>(REFUND_STAGE.SCROLLING);
  const [refundedCount, setRefundedCount] = useState(REFUND_COUNT);
  const [isCancelled, setIsCancelled] = useState(true);

  const sceneRef = useScrollScene<HTMLElement>(
    (section) => {
      const stretch = { trigger: section, start: 'top 60%', end: 'bottom bottom' };
      const scroll = followScroll(stretch, (progress) => {
        const refundedShare = clampShare((progress - REFUNDS_FROM) / (REFUNDS_TO - REFUNDS_FROM));
        setIsCancelled(progress > REFUNDS_FROM / 2);
        setRefundedCount(Math.round(refundedShare * REFUND_COUNT));
      });
      stopFollowingOnClick(scroll, section.querySelector('.scene-controls')!);
    },
    () => {
      setIsCancelled(true);
      setRefundedCount(REFUND_COUNT);
    },
  );

  const isRefunding = stage === REFUND_STAGE.CONFIRMED && refundedCount < REFUND_COUNT;
  useInterval(REFUND_EVERY_MS, isRefunding, () =>
    setRefundedCount(Math.min(REFUND_COUNT, refundedCount + REFUNDS_AT_ONCE)),
  );

  const goTo = (nextStage: RefundStage) => {
    const isConfirmed = nextStage === REFUND_STAGE.CONFIRMED;
    setStage(nextStage);
    setIsCancelled(isConfirmed);
    setRefundedCount(0);
    playSound(isConfirmed ? SOUND.DROP : SOUND.SEAT);
  };
  return { sceneRef, stage, refundedCount, isCancelled, isRefunding, goTo };
};
