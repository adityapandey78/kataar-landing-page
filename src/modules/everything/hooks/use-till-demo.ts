'use client';

import { gsap } from 'gsap';
import { useRef, useState } from 'react';
import { followScroll } from '@/common/helpers/scroll-animation';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import type { PaymentMethod } from '@/modules/everything/constants/payment-method';
import {
  countTickets,
  DOOR_BUYERS,
  sellTicket,
  tillAfter,
} from '@/modules/everything/helpers/till';
import type { Till } from '@/modules/everything/types/helpers';

const SEATS_FOR_VISITOR = 18;
const ALL_PAID_AT = 0.6;

/** The scroll brings the buyers. Once the visitor presses a key, it leaves the till alone. */
export const useTillDemo = () => {
  const [till, setTill] = useState<Till>(() => tillAfter(DOOR_BUYERS.length));
  const [method, setMethod] = useState<PaymentMethod>(DOOR_BUYERS.at(-1)!);
  const isVisitorSellingRef = useRef(false);

  const sceneRef = useScrollScene<HTMLElement>((section, { scrub }) => {
    const stretch = { trigger: section, start: 'top 60%', end: 'bottom 90%' };
    followScroll(stretch, (progress) => {
      if (isVisitorSellingRef.current) {
        return;
      }
      const paidShare = Math.min(1, progress / ALL_PAID_AT);
      const buyerCount = Math.floor(paidShare * DOOR_BUYERS.length);
      setTill(tillAfter(buyerCount));
      setMethod(DOOR_BUYERS[Math.max(0, buyerCount - 1)]!);
    });
    const printing = gsap.timeline({ scrollTrigger: { ...stretch, scrub } });
    printing.from('.till-ticket', { yPercent: -102, duration: 1 - ALL_PAID_AT }, ALL_PAID_AT);
  });

  const soldByVisitor = Math.max(0, countTickets(till) - DOOR_BUYERS.length);
  const isSoldOut = soldByVisitor === SEATS_FOR_VISITOR;

  /** Whoever the scroll was still to bring has paid by now. */
  const takeOver = (): Till => {
    isVisitorSellingRef.current = true;
    return countTickets(till) < DOOR_BUYERS.length ? tillAfter(DOOR_BUYERS.length) : till;
  };
  const chooseMethod = (chosen: PaymentMethod) => {
    setTill(takeOver());
    setMethod(chosen);
  };
  const sell = () => {
    const currentTill = takeOver();
    setTill(isSoldOut ? tillAfter(DOOR_BUYERS.length) : sellTicket(currentTill, method));
  };
  return { sceneRef, till, method, soldByVisitor, isSoldOut, chooseMethod, sell };
};
