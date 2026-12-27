import type { ExampleShow } from '@/common/types/helpers';

// All of them are made up. A poster is drawn from the id, and each id was chosen for the inks it gives.

/** The organizers' page prints the name the visitor types over this one. */
export const COMEDY_SHOW: ExampleShow = {
  id: 'mummy-8',
  name: "Mummy, I'm On Stage",
  day: '2027-02-19',
  dayLabel: 'Fri 19 Feb',
  city: 'Pune',
  rupees: 399,
};

/** For whatever goes wrong or sells out: never the show that a visitor has named. */
export const CONCERT: ExampleShow = {
  id: 'uncle-172',
  name: 'Uncle Will Now Sing',
  day: '2027-03-06',
  dayLabel: 'Sat 6 Mar',
  city: 'Kolkata',
  rupees: 1_000,
};

export const STADIUM_CONCERT: ExampleShow = {
  id: 'louder-8',
  name: 'Louder Than Last Year',
  day: '2027-03-27',
  dayLabel: 'Sat 27 Mar',
  city: 'Bengaluru',
  rupees: 4_500,
};

export const EXAMPLE_SHOWS: readonly ExampleShow[] = [
  {
    id: 'rabbit-56',
    name: 'The Rabbit Is Late',
    day: '2027-01-16',
    dayLabel: 'Sat 16 Jan',
    city: 'Coimbatore',
    rupees: 200,
    isForChildren: true,
  },
  {
    id: 'trek-39',
    name: 'Not Far, They Said',
    day: '2027-01-17',
    dayLabel: 'Sun 17 Jan',
    city: 'Lonavala',
    rupees: 650,
  },
  {
    id: 'laugh-40',
    name: 'Please Laugh',
    day: '2027-01-17',
    dayLabel: 'Sun 17 Jan',
    city: 'Indore',
    rupees: 0,
  },
  {
    id: 'garba-22',
    name: 'Garba Till Late',
    day: '2027-01-30',
    dayLabel: 'Sat 30 Jan',
    city: 'Ahmedabad',
    rupees: 250,
  },
  {
    id: 'king-107',
    name: 'The King Lost His Moustache',
    day: '2027-02-07',
    dayLabel: 'Sun 7 Feb',
    city: 'Jaipur',
    rupees: 150,
    isForChildren: true,
  },
  {
    id: 'nani-134',
    name: 'Nani Never Measures',
    day: '2027-02-13',
    dayLabel: 'Sat 13 Feb',
    city: 'Lucknow',
    rupees: 800,
    isForChildren: true,
  },
  COMEDY_SHOW,
  CONCERT,
  STADIUM_CONCERT,
];
