/** The example on both pages. Nobody plays it: the name, the comic and the room are made up. Its poster and ticket paper are drawn from the id, which was chosen for the inks of the brand. */
export const SHOW = { id: 'mummy-8', name: "Mummy, I'm On Stage", when: ['Fri 19 Feb 2027', '8:00 pm'], venue: 'The Back Room, Pune' };
/** The other one, for whatever goes wrong or sells out: never the show that a visitor has named. */
export const UNCLE = { id: 'uncle-172', name: 'Uncle Will Now Sing' };
/** As in the app: a picture of a ticket is useless moments later. */
export const TICKET_CODE_SECONDS = 30;

// The pretend sale: a corner of the room

export const SEATS_IN_ROW = 8;
export const SEAT_COUNT = 40;
/** Row C, seat 5: on hold for the visitor when they get there. */
export const FIRST_SEAT = 20;
/** What a store gives unless it says otherwise. */
export const HOLD_SECONDS = 8 * 60;

/** How many are ahead when somebody opens the buyers' page. */
export const FIRST_PLACE = 462;
/** And the number the draw gives them. */
export const FIRST_DRAWN = 118;
