'use client';

import { type CSSProperties, useState } from 'react';
import { Button } from '@/common/components/button';
import { play } from '@/common/helpers/sound';
import { useEvery } from '@/common/hooks/use-every';
import { Person } from '@/modules/landing/components/person';
import { lookOf } from '@/modules/landing/helpers/crowd';
import { useScene } from '@/modules/landing/hooks/use-scene';

const ORDERS = [
  { name: 'Aarohi Deshpande', seat: 'A1', email: 'aarohi.deshpande@example.com' },
  { name: 'Kabir Menon', seat: 'A2', email: 'kabir.menon@example.com' },
  { name: 'Fatima Shaikh', seat: 'A5', email: 'fatima.shaikh@example.com' },
  { name: 'Harpreet Gill', seat: 'B3', email: 'harpreet.gill@example.com' },
  { name: 'Ananya Iyer', seat: 'B4', email: 'ananya.iyer@example.com' },
  { name: "Joseph D'Souza", seat: 'B7', email: 'joseph.dsouza@example.com' },
  { name: 'Meher Irani', seat: 'C2', email: 'meher.irani@example.com' },
  { name: 'Tenzin Bhutia', seat: 'C6', email: 'tenzin.bhutia@example.com' },
];
/** These come in by themselves. The others are for the visitor to sell. */
const BY_THEMSELVES = 5;
const SALE_MS = 620;

/** The queue turned on its side: whoever bought is a row with an email. */
export function OrdersList() {
  const [list, played] = useScene<HTMLDivElement>();
  const [came, setCame] = useState(0);
  const [sold, setSold] = useState<number | null>(null);
  useEvery(SALE_MS, played === 'play' && sold === null && came < BY_THEMSELVES, () => setCame((count) => count + 1));
  // At rest, and without JavaScript, they are all there
  const shown = sold ?? (played === 'rest' || came === BY_THEMSELVES ? BY_THEMSELVES : came);
  const full = shown === ORDERS.length;
  return (
    <section aria-labelledby="orders-title" data-stop data-rest className="on-paper full orders">
      <div className="orders-words">
        <h2 id="orders-title" className="headline">
          The crowd leaves. The emails stay.
        </h2>
        <p className="say mt-5">Every order comes with the buyer's email. Download the whole list after the show, or during it.</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Button
            className="land-dark"
            onClick={() => {
              setSold(full ? 0 : shown + 1);
              play(full ? 'drop' : 'seat');
            }}
          >
            {full ? 'Start over' : 'Sell a seat'}
          </Button>
          <output className="font-bold">{sold !== null && sold > 0 && (full ? 'Eight seats, eight emails.' : 'Sold. One more email.')}</output>
        </div>
      </div>
      <div ref={list} data-scene={played} className="orders-file">
        <p className="mb-3 flex justify-between gap-4 font-bold">
          <span>Orders</span>
          <span>Sample data</span>
        </p>
        <table>
          <thead className="sr-only">
            <tr>
              <th>Buyer</th>
              <th>Seat</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {ORDERS.map(({ name, seat, email }, i) => (
              <tr key={email} data-sold={i < shown} aria-hidden={i >= shown} style={{ '--i': i } as CSSProperties}>
                <td>
                  <Person bust look={lookOf(i + 2, 'paper')} />
                  <b>{name}</b>
                </td>
                <td className="display">{seat}</td>
                <td>{email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
