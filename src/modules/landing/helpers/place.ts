/** A place in the example queue. */
export interface Place {
  ahead: number;
  /** When that many were ahead, in milliseconds. */
  since: number;
}

/** One goes in every two seconds. */
export const HOP_MS = 2_000;

export const aheadAt = ({ ahead, since }: Place, now: number) => Math.max(1, ahead - Math.floor(Math.max(0, now - since) / HOP_MS));

/** The same place some time later, for a visitor who has none to spare. */
export const hurried = (place: Place, by: number, now: number): Place => ({ ahead: Math.max(1, aheadAt(place, now) - by), since: now });

/** What the tab remembers may be anything. */
export function readPlace(kept: string | null): Place | null {
  try {
    const { ahead, since } = JSON.parse(kept ?? 'null') as Partial<Place>;
    return Number.isInteger(ahead) && Number.isInteger(since) && ahead! > 0 ? { ahead: ahead!, since: since! } : null;
  } catch {
    return null;
  }
}
