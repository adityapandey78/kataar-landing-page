/** What the example costs at the door, where nobody pays a booking fee. */
const DOOR_PRICE = 399;
export const WAYS_TO_PAY = ['Cash', 'UPI', 'Card'] as const;
export type WayToPay = (typeof WAYS_TO_PAY)[number];
/** Tickets sold at the door, by how they were paid. */
export type Till = Readonly<Record<WayToPay, number>>;

/** Who comes to the door, in this order. */
export const AT_THE_DOOR: readonly WayToPay[] = ['UPI', 'Cash', 'UPI', 'UPI', 'Card', 'UPI', 'Cash', 'UPI'];

export const sellAtDoor = (till: Till, way: WayToPay): Till => ({ ...till, [way]: till[way] + 1 });

export const tillAfter = (sold: number): Till => AT_THE_DOOR.slice(0, sold).reduce(sellAtDoor, { Cash: 0, UPI: 0, Card: 0 });

export const costOf = (tickets: number) => tickets * DOOR_PRICE;

export function totalOf(till: Till): { tickets: number; rupees: number } {
  const tickets = WAYS_TO_PAY.reduce((sum, way) => sum + till[way], 0);
  return { tickets, rupees: costOf(tickets) };
}
