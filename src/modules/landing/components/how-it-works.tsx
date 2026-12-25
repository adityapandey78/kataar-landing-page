import type { CSSProperties } from 'react';
import { Poster } from '@/common/components/poster';
import { Person } from '@/modules/landing/components/person';
import { SeatRows } from '@/modules/landing/components/seat-rows';
import { Steps } from '@/modules/landing/components/steps';
import { SHOW } from '@/modules/landing/constants';
import { lookOf, YOU } from '@/modules/landing/helpers/crowd';

/** Made up, like the show of the page. The ids were chosen for their inks. */
const ON_THE_WALL = [
  { id: 'garba-2', name: 'Garba Till Late', at: { left: '4%', top: '5%', width: '43%', rotate: '-3deg' } },
  { id: 'ragas-5', name: 'Monsoon Ragas', at: { left: '53%', top: '3%', width: '43%', rotate: '2deg' } },
  { id: SHOW.id, name: SHOW.name, at: { left: '40%', top: '39%', width: '50%', rotate: '-1deg' } },
];
const MINE = 7;
const FREE = [1, 5, 11, 13];

const WALL = (
  <>
    {ON_THE_WALL.map(({ id, name, at }, i) => (
      <div key={id} className="frame-poster" style={{ ...at, '--at': i } as CSSProperties}>
        <Poster seed={id} name={name} className="size-full" />
      </div>
    ))}
    <Person className="frame-you" />
  </>
);

const seatOf = (seat: number) => {
  if (seat === MINE) return YOU;
  return FREE.includes(seat) ? null : lookOf(seat, 'blue');
};
const SEAT = <SeatRows chair={{ free: '#ffb84d', taken: '#14248a' }} sits={seatOf} mine={{ seat: MINE, name: 'C5' }} />;

const PHONE = (
  <>
    <Person className="frame-you" />
    <div className="frame-phone">
      <p>
        <b>C5</b>
        <b className="figures">7:42</b>
      </p>
      <p>Full amount</p>
      <i />
      <span>UPI</span>
      <span>Card</span>
      <strong className="stamp display">Paid</strong>
    </div>
  </>
);

const DOOR = (
  <svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMax slice">
    <path fill="#d9920a" d="M0 262h240v38H0z" />
    <path fill="#ffb84d" d="M126 96h90v166h-90z" />
    <path fill="#f8b617" d="M126 262h90l-34 38H34z" />
    <path fill="#a80f47" d="M112 60h118v42H112z" />
    <text x="171" y="91" textAnchor="middle" fontSize="29" fill="#f8f3ea" className="font-extrabold font-stretch-condensed">
      TONIGHT
    </text>
    <g className="goes-in">
      <use href="#person" x="44" y="92" width="72" height="195" style={{ '--head': YOU.head, '--body': YOU.body } as CSSProperties} />
      <g transform="rotate(8 112 178)">
        <path fill="#f8f3ea" d="M94 158h36v52H94z" />
        <path fill="#e5371f" d="M94 158h36v14H94z" />
      </g>
    </g>
  </svg>
);

const STEPS = [
  { title: 'Find an event', text: 'Search by city, date or kind of event, without signing in.', picture: WALL },
  { title: 'Pick your seat', text: 'Open the live map and tap the exact seat you want.', picture: SEAT },
  { title: 'Pay', text: "It's held for you while you pay by UPI or card.", picture: PHONE },
  { title: 'Go', text: 'Your ticket is on your phone, so bring the phone.', picture: DOOR },
];

/** The pink figure of the page, from a poster to the door. */
export const HowItWorks = () => <Steps title="From bored to booked." steps={STEPS} className="on-paper" />;
