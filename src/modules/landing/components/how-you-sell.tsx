'use client';

import type { CSSProperties } from 'react';
import { Poster } from '@/common/components/poster';
import { SeatRows } from '@/modules/landing/components/seat-rows';
import { useShow } from '@/modules/landing/components/show';
import { Steps } from '@/modules/landing/components/steps';
import { lookOf } from '@/modules/landing/helpers/crowd';

const ROWS = [7, 9, 11, 13];
const PHONES = [0, 1, 2];

const PLAN = (
  <svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMax slice">
    <path fill="#f8f3ea" d="M48 74h144v26H48z" />
    <text x="120" y="93" textAnchor="middle" fontSize="17" fill="#2440e0" className="font-extrabold">
      STAGE
    </text>
    {ROWS.map((seats, row) => (
      <g key={seats} className="drawn" style={{ '--at': row } as CSSProperties}>
        {Array.from({ length: seats }, (_, seat) => {
          const across = seat - (seats - 1) / 2;
          // oxlint-disable-next-line react/no-array-index-key -- they stay where they are
          return <rect key={seat} x={120 + across * 17 - 6} y={126 + row * 21 - across ** 2 * 0.34} width="12" height="14" rx="3" fill={row === 0 ? '#ffb84d' : '#f8f3ea'} />;
        })}
      </g>
    ))}
    <g className="drawn" style={{ '--at': ROWS.length } as CSSProperties}>
      <path fill="#f8b617" d="M28 222h184v46H28z" />
      <text x="120" y="252" textAnchor="middle" fontSize="19" fill="#0a090b" className="font-extrabold">
        Standing
      </text>
    </g>
  </svg>
);

const HOUSE = <SeatRows chair={{ free: '#a80f47', taken: '#a80f47' }} sits={(seat) => lookOf(seat, 'deep')} />;

/** With the show the visitor named, wherever it is seen. */
export function HowYouSell() {
  const { name, seed } = useShow();
  const poster = <Poster seed={seed} name={name} className="size-full" />;
  const steps = [
    {
      title: 'List your show',
      text: 'Add a date, prices and your poster, or let us draw one.',
      picture: (
        <>
          <div className="frame-poster" style={{ left: '14%', top: '10%', width: '66%', rotate: '-2deg' }}>
            {poster}
          </div>
          <b className="tag frame-date">Fri, 19 Feb</b>
          <b className="tag frame-price figures">₹399</b>
        </>
      ),
    },
    { title: 'Draw the room', text: 'Place rows, sections and standing areas, or just say how many fit.', picture: PLAN },
    {
      title: 'Share your page',
      text: 'Sell by link straight away, and on Explore after we say yes.',
      picture: PHONES.map((phone) => (
        <div key={phone} className="frame-shared" style={{ '--at': phone } as CSSProperties}>
          {poster}
          <b>Tickets</b>
        </div>
      )),
    },
    { title: 'Watch it sell', text: 'See how many seats are gone and who bought them.', picture: HOUSE },
  ];
  return <Steps title="From first poster to last seat." steps={steps} className="on-rani" people={8} />;
}
