import type { ReactNode, RefObject } from 'react';
import type { ButtonTone, PosterFace } from '@/common/constants/looks';
import type { ExampleShow, Option, Palette, PersonLook } from '@/common/types/helpers';

export interface ButtonLook {
  tone?: ButtonTone;
}

export interface SwitchProps {
  isOn: boolean;
  onChange(isOn: boolean): void;
  children: ReactNode;
}

export type Random = () => number;

export interface PosterArt {
  draw(ink: Palette, random: Random): ReactNode;
  /** The box is in % of the poster's width, on a 100 x 125 sheet. */
  type: {
    face: PosterFace;
    at: string;
    width: number;
    height: number;
    max: number;
    color(ink: Palette): string;
  };
}

export interface PopupProps {
  buttonRef: RefObject<HTMLButtonElement | null>;
  /** Said at the top of the sheet on a phone, where the control is far away. */
  title: string;
  children: ReactNode;
}

export interface SelectProps {
  label: string;
  value: string;
  /** Drawn in the place of the value's text, which a screen reader still says. */
  valueArt?: ReactNode;
  options: Option[];
  onChange(value: string): void;
}

export interface SearchableSelectProps {
  label: string;
  value: string;
  valueText: string;
  valueArt?: ReactNode;
  /** Null: no search box, and typing jumps through the list. */
  searchLabel: string | null;
  emptyText: string;
  findOptions(typed: string): Option[];
  onChange(value: string): void;
}

export interface QueuedShow extends ExampleShow {
  /** In steps of the queue. */
  place: number;
  isFilteredOut?: boolean;
  look?: PersonLook;
  extra?: ReactNode;
  className?: string;
}

export interface PayToGoFirstProps {
  title: string;
  text: string;
  /** What stands in front of the stadium concert. */
  showsBefore: readonly ExampleShow[];
  /** The show of the visitor. It takes the place of the example of that day. */
  visitorShow?: { id: string; name: string };
}

export interface SceneTextProps {
  titleId: string;
  /** In the words somebody would look for. */
  topic?: string;
  title: string;
  text: string;
  children?: ReactNode;
}

export interface Step {
  title: string;
  text: string;
  picture: ReactNode;
}

export interface StepsProps {
  title: string;
  steps: readonly Step[];
  className: string;
}

export interface ChairProps {
  left: number;
  top: number;
  fill: string;
  sitter: PersonLook | null;
  className?: string;
}

export interface SeatRowsProps {
  chairFill: { free: string; taken: string };
  /** Seats are counted from the far left. */
  sitterOf(seat: number): PersonLook | null;
  visitorSeat?: { seat: number; name: string };
}

export type SlipLine = readonly [label: string, amount: string];

export interface PaymentSlipProps {
  lines: readonly SlipLine[];
  total: SlipLine;
}

export interface NamedLink {
  href: string;
  name: string;
}

export interface HeaderLinks {
  links: readonly NamedLink[];
  action: NamedLink;
}

export interface FooterLink extends NamedLink {
  /** For whoever hears the links one by one, without the group's title. */
  fullName?: string;
}

export interface FooterGroup {
  title: string;
  links: readonly FooterLink[];
}
