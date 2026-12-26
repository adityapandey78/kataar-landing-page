export interface ShowName {
  /** Null until somebody touches the field. */
  typedName: string | null;
  /** What the visitor typed, or the example. */
  name: string;
  posterSeed: string;
  setTypedName(name: string): void;
}
