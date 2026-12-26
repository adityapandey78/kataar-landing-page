import type { ReactNode } from 'react';
import type { EventKind } from '@/modules/buyers/constants/event-kinds';
import type { Sale, SaleAnswer } from '@/modules/buyers/types/helpers';

export interface SeatGridProps {
  sale: Sale;
  onPick(seat: number): void;
}

export interface CounterAnswerProps {
  sale: Sale;
  wasTooLate: boolean;
  onAnswer(type: SaleAnswer): void;
}

export interface EventPrint {
  ground: string;
  /** 48 by 24. */
  art: ReactNode;
}

/** In em: how far the row moves to the right and up, so that the pictures fall into the letters. */
export interface FootPrintProps {
  id: string;
  kind: EventKind;
  /** Where the letters stand. */
  baseline: string;
  shift?: number;
  raise?: number;
}

export interface StageWordProps {
  kind: EventKind;
  fontSize: number;
}
