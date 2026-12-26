import type { Ground } from '@/common/constants/ground';
import type { NamedLink } from '@/common/types/components';
import type { CrowdShape, RopeSide } from '@/modules/everything/constants/crowd';

export type Board = string | NamedLink;

export interface CrowdProps {
  ground: Ground;
  ropeSide: RopeSide;
  boards: readonly Board[];
  shape?: CrowdShape;
  /** So that not every crowd is dressed the same. */
  firstGuest: number;
  /** False where the visitor stands in the scene above already. */
  hasVisitor?: boolean;
}
