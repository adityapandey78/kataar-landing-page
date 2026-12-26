'use client';

import type { CSSProperties } from 'react';
import { Poster } from '@/common/components/poster';
import { SeatRows } from '@/common/components/seat-rows';
import { Steps } from '@/common/components/steps';
import { GROUND } from '@/common/constants/ground';
import { INK } from '@/common/constants/ink';
import { guestLook } from '@/common/helpers/guest-look';
import { range } from '@/common/helpers/range';
import { useShowName } from '@/modules/organizers/hooks/use-show-name';

const ListedShow = () => (
  <>
    <div
      className="frame-poster"
      style={{ left: '14%', top: '10%', width: '66%', rotate: '-2deg' }}
    >
      <VisitorPoster />
    </div>
    <b className="tag frame-date">Fri, 19 Feb</b>
    <b className="tag frame-price figures">₹399</b>
  </>
);

const VisitorPoster = () => {
  const { name, posterSeed } = useShowName();
  return <Poster seed={posterSeed} name={name} className="size-full" />;
};

const PLAN_ROWS = [7, 9, 11, 13];

const RoomPlan = () => (
  <svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMax slice">
    <path fill={INK.PAPER} d="M48 74h144v26H48z" />
    <text
      x="120"
      y="93"
      textAnchor="middle"
      fontSize="17"
      fill={INK.BLUE}
      className="font-extrabold"
    >
      STAGE
    </text>
    {PLAN_ROWS.map((seatCount, row) => (
      <g key={seatCount} className="appearing">
        {range(seatCount).map((seat) => {
          const fromMiddle = seat - (seatCount - 1) / 2;
          return (
            <rect
              key={seat}
              x={120 + fromMiddle * 17 - 6}
              y={126 + row * 21 - fromMiddle ** 2 * 0.34}
              width="12"
              height="14"
              rx="3"
              fill={row === 0 ? INK.AMBER : INK.PAPER}
            />
          );
        })}
      </g>
    ))}
    <g className="appearing">
      <path fill={INK.YELLOW} d="M28 222h184v46H28z" />
      <text
        x="120"
        y="252"
        textAnchor="middle"
        fontSize="19"
        fill={INK.BLACK}
        className="font-extrabold"
      >
        Standing
      </text>
    </g>
  </svg>
);

const SharedPages = () =>
  range(3).map((phone) => (
    <div key={phone} className="frame-shared" style={{ '--place': phone } as CSSProperties}>
      <VisitorPoster />
      <b>Tickets</b>
    </div>
  ));

const FullRoom = () => (
  <SeatRows
    chairFill={{ free: INK.VIOLET, taken: INK.VIOLET }}
    sitterOf={(seat) => guestLook(seat, GROUND.BLACK)}
  />
);

const STEPS = [
  {
    title: 'List your show',
    text: 'Add a date, prices and your poster, or let us draw one.',
    picture: <ListedShow />,
  },
  {
    title: 'Draw the room',
    text: 'Place rows, sections and standing areas, or just say how many fit.',
    picture: <RoomPlan />,
  },
  {
    title: 'Share your page',
    text: 'Sell by link straight away, and on Explore after we say yes.',
    picture: <SharedPages />,
  },
  {
    title: 'Watch it sell',
    text: 'See how many seats are gone and who bought them.',
    picture: <FullRoom />,
  },
];

export const HowSellingWorks = () => (
  <Steps title="From first poster to last seat." steps={STEPS} className={GROUND.PINK} />
);
