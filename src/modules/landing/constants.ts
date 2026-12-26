/** The example on both pages. Nobody plays it: the name, the comic and the room are made up. Its poster and ticket paper are drawn from the id, which was chosen for the inks of the brand. */
export const SHOW = { id: 'mummy-8', name: "Mummy, I'm On Stage", when: ['Fri 19 Feb 2027', '8:00 pm'], venue: 'The Back Room, Pune' };
/** The other one, for whatever goes wrong or sells out: never the show that a visitor has named. */
export const UNCLE = { id: 'uncle-172', name: 'Uncle Will Now Sing' };
export interface Example {
  /** Its poster is drawn from it, and it was chosen for the inks. */
  id: string;
  name: string;
  kind: string;
  day: string;
  when: string;
  city: string;
  /** What the organizer asks, in rupees. The buyer sees the full price. */
  price: number;
  children?: true;
}
/** What today is in the examples, so that "this weekend" means something on any day. */
export const EXAMPLE_TODAY = 'Thu 14 Jan 2027';
export const EXAMPLE_WEEKEND = ['2027-01-15', '2027-01-17'] as const;
/** The queue of shows, the soonest in front. All of them are made up. */
export const SHOWS: readonly Example[] = [
  { id: 'rabbit-4', name: 'The Rabbit Is Late', kind: 'Magic show', day: '2027-01-16', when: 'Sat 16 Jan', city: 'Coimbatore', price: 200, children: true },
  { id: 'trek-39', name: 'Not Far, They Said', kind: 'Trek', day: '2027-01-17', when: 'Sun 17 Jan', city: 'Lonavala', price: 650 },
  { id: 'laugh-40', name: 'Please Laugh', kind: 'Open mic', day: '2027-01-17', when: 'Sun 17 Jan', city: 'Indore', price: 0 },
  { id: 'garba-22', name: 'Garba Till Late', kind: 'Garba', day: '2027-01-30', when: 'Sat 30 Jan', city: 'Ahmedabad', price: 250 },
  { id: 'king-107', name: 'The King Lost His Moustache', kind: 'Puppet show', day: '2027-02-07', when: 'Sun 7 Feb', city: 'Jaipur', price: 150, children: true },
  { id: 'nani-134', name: 'Nani Never Measures', kind: 'Cooking workshop', day: '2027-02-13', when: 'Sat 13 Feb', city: 'Lucknow', price: 800, children: true },
  { id: SHOW.id, name: SHOW.name, kind: 'Stand-up', day: '2027-02-19', when: 'Fri 19 Feb', city: 'Pune', price: 399 },
  { ...UNCLE, kind: 'Concert', day: '2027-03-06', when: 'Sat 6 Mar', city: 'Kolkata', price: 1_000 },
  { id: 'louder-8', name: 'Louder Than Last Year', kind: 'Stadium concert', day: '2027-03-27', when: 'Sat 27 Mar', city: 'Bengaluru', price: 4_500 },
];

// The pretend sale: a corner of the room

export const SEATS_IN_ROW = 8;
export const SEAT_COUNT = 40;
/** Row C, seat 5: on hold for the visitor when they get there. */
export const FIRST_SEAT = 20;
/** What a store gives unless it says otherwise. */
export const HOLD_SECONDS = 8 * 60;
