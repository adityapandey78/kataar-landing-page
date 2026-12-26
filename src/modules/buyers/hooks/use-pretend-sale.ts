'use client';

import { useReducer, useState } from 'react';
import { SOUND } from '@/common/constants/sounds';
import { playSound } from '@/common/helpers/sound';
import { useInterval } from '@/common/hooks/use-interval';
import { SALE_ACTION, SALE_STAGE } from '@/modules/buyers/constants/sale';
import { saleReducer, startSale } from '@/modules/buyers/helpers/sale';
import type { Sale, SaleAnswer } from '@/modules/buyers/types/helpers';

const SECOND_MS = 1_000;
const OTHERS_BUY_EVERY_MS = 850;
const SEATS_FOR_OTHERS = 5;

export const usePretendSale = (
  isVisible: boolean,
): {
  sale: Sale;
  /** The visitor pressed a seat that somebody else has. */
  wasTooLate: boolean;
  pickSeat(seat: number): void;
  answer(type: SaleAnswer): void;
} => {
  const [sale, dispatch] = useReducer(saleReducer, undefined, startSale);
  const [soldToOthers, setSoldToOthers] = useState(0);
  const [wasTooLate, setWasTooLate] = useState(false);

  useInterval(OTHERS_BUY_EVERY_MS, isVisible && soldToOthers < SEATS_FOR_OTHERS, () => {
    setSoldToOthers((count) => count + 1);
    dispatch({ type: SALE_ACTION.SELL_TO_OTHERS, random: Math.random() });
  });
  useInterval(SECOND_MS, isVisible && sale.stage === SALE_STAGE.HELD, () =>
    dispatch({ type: SALE_ACTION.TICK }),
  );

  const pickSeat = (seat: number) => {
    const isTaken = sale.takenSeats.includes(seat);
    setWasTooLate(isTaken);
    if (sale.stage === SALE_STAGE.PAID) {
      return;
    }
    playSound(isTaken ? SOUND.LIMIT : SOUND.SEAT);
    dispatch({ type: SALE_ACTION.PICK, seat });
  };
  const answer = (type: SaleAnswer) => {
    setWasTooLate(false);
    dispatch({ type });
    if (type === SALE_ACTION.HOLD) {
      playSound(SOUND.HOLD);
    }
  };
  return { sale, wasTooLate, pickSeat, answer };
};
