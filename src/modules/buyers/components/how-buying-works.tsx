import { PersonFigure, Person } from '@/common/components/person';
import { Poster } from '@/common/components/poster';
import { SeatRows } from '@/common/components/seat-rows';
import { Steps } from '@/common/components/steps';
import { COMEDY_SHOW, CONCERT } from '@/common/constants/example-shows';
import { GROUND } from '@/common/constants/ground';
import { INK } from '@/common/constants/ink';
import { VISITOR_LOOK } from '@/common/constants/looks';
import { guestLook } from '@/common/helpers/guest-look';
import type { PersonLook } from '@/common/types/helpers';

const WALL_POSTERS = [
  {
    id: 'garba-22',
    name: 'Garba Till Late',
    place: { left: '4%', top: '5%', width: '43%', rotate: '-3deg' },
  },
  {
    id: CONCERT.id,
    name: CONCERT.name,
    place: { left: '53%', top: '3%', width: '43%', rotate: '2deg' },
  },
  {
    id: COMEDY_SHOW.id,
    name: COMEDY_SHOW.name,
    place: { left: '40%', top: '39%', width: '50%', rotate: '-1deg' },
  },
];

const PosterWall = () => (
  <>
    {WALL_POSTERS.map(({ id, name, place }) => (
      <div key={id} className="frame-poster" style={place}>
        <Poster seed={id} name={name} className="size-full" />
      </div>
    ))}
    <Person className="frame-visitor" />
  </>
);

const VISITOR_SEAT = 7;
const FREE_SEATS = [1, 5, 11, 13];

const sitterOf = (seat: number): PersonLook | null => {
  if (seat === VISITOR_SEAT) {
    return VISITOR_LOOK;
  }
  return FREE_SEATS.includes(seat) ? null : guestLook(seat, GROUND.BLUE);
};

const SeatedVisitor = () => (
  <SeatRows
    chairFill={{ free: INK.AMBER, taken: INK.DARK_BLUE }}
    sitterOf={sitterOf}
    visitorSeat={{ seat: VISITOR_SEAT, name: 'C5' }}
  />
);

const PaidOnPhone = () => (
  <>
    <Person className="frame-visitor" />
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

const VenueDoor = () => (
  <svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMax slice">
    <path fill={INK.OCHRE} d="M0 262h240v38H0z" />
    <path fill={INK.AMBER} d="M126 96h90v166h-90z" />
    <path fill={INK.YELLOW} d="M126 262h90l-34 38H34z" />
    <path fill={INK.VIOLET} d="M112 60h118v42H112z" />
    <text
      x="171"
      y="91"
      textAnchor="middle"
      fontSize="29"
      fill={INK.PAPER}
      className="font-extrabold font-stretch-condensed"
    >
      TONIGHT
    </text>
    <g className="walks-in">
      <PersonFigure look={VISITOR_LOOK} x={44} y={92} width={72} height={195} />
      <g transform="rotate(8 112 178)">
        <path fill={INK.PAPER} d="M94 158h36v52H94z" />
        <path fill={INK.BLUE} d="M94 158h36v14H94z" />
      </g>
    </g>
  </svg>
);

const STEPS = [
  {
    title: 'Find an event',
    text: 'Search by city, date or kind of event, without signing in.',
    picture: <PosterWall />,
  },
  {
    title: 'Pick your seat',
    text: 'Open the live map and tap the exact seat you want.',
    picture: <SeatedVisitor />,
  },
  {
    title: 'Pay',
    text: "It's held for you while you pay by UPI or card.",
    picture: <PaidOnPhone />,
  },
  {
    title: 'Go',
    text: 'Your ticket is on your phone, so bring the phone.',
    picture: <VenueDoor />,
  },
];

export const HowBuyingWorks = () => (
  <Steps title="From bored to booked." steps={STEPS} className={GROUND.PAPER} />
);
