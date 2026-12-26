'use client';

import { OpenStore } from '@/modules/landing/components/open-store';
import { useShow } from '@/modules/landing/components/show';
import { ShowQueue } from '@/modules/landing/components/show-queue';
import { Sign } from '@/modules/landing/components/sign';
import { SHOW, SHOWS } from '@/modules/landing/constants';
import { YOU } from '@/modules/landing/helpers/crowd';
import { LONGEST, saysOf } from '@/modules/landing/helpers/letters';

const MINE = SHOWS.find(({ id }) => id === SHOW.id)!;
const BIG = SHOWS.at(-1)!;

/** The visitor names a show. Its poster is as large as the stadium's, and stands in front of it. */
export function NameShow() {
  const { typed, name, seed, type } = useShow();
  return (
    <section className="night opening">
      <div className="wide opening-words">
        <h1 className="headline">Sell your tickets. Keep your crowd.</h1>
        <p className="say">Kataar gives you your own page to sell tickets from, and the email of everyone who buys.</p>
        <Sign name={name} />
      </div>
      <div className="opening-low">
        <div className="wide opening-field">
          <label>
            <span className="font-bold">Name your show</span>
            <input
              className="land-name"
              maxLength={LONGEST}
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="done"
              value={typed ?? ''}
              placeholder={name}
              onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.blur()}
              onChange={({ target }) => type(target.value)}
            />
          </label>
          <div className="opening-press">
            <OpenStore className="btn" tone="rani" />
            <output className="font-semibold">{saysOf(typed)}</output>
          </div>
          <p className="font-semibold">We take 2% of each ticket, plus GST. Free tickets cost nothing.</p>
        </div>
        <p className="sr-only">Your show's name in giant letters. Its poster stands in a queue in front of a stadium concert's poster of the same size.</p>
        <div className="queue">
          <div aria-hidden className="pavement" />
          <ShowQueue
            shows={[
              { ...MINE, id: seed, name, at: 0, look: YOU, className: 'show-mine' },
              { ...BIG, at: 1 },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
