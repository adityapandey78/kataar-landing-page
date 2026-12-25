'use client';

import type { CSSProperties } from 'react';
import { Poster } from '@/common/components/poster';
import { OpenStore } from '@/modules/landing/components/open-store';
import { Person } from '@/modules/landing/components/person';
import { useShow } from '@/modules/landing/components/show';
import { Sign } from '@/modules/landing/components/sign';
import { OrganizersTop } from '@/modules/landing/components/top';
import { lookOf, YOU } from '@/modules/landing/helpers/crowd';
import { LONGEST, peopleFor, saysOf } from '@/modules/landing/helpers/letters';

/** Every letter of the name brings one more person. */
export function NameShow() {
  const { typed, name, seed, type } = useShow();
  const people = peopleFor(typed, name);
  return (
    <section data-first className="night opening">
      <OrganizersTop />
      <div className="wide opening-words">
        <h1 className="headline">Sell your tickets. Keep your crowd.</h1>
        <p className="say">Kataar gives you your own page to sell tickets from, and the email of everyone who buys.</p>
        <Sign name={name} />
        <div className="opening-field">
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
          <OpenStore className="btn" tone="rani" />
          <output className="figures font-semibold">{saysOf(typed)}</output>
        </div>
      </div>
      <p className="sr-only">Your show's name in giant letters, its poster, and one person queuing for every letter.</p>
      <div aria-hidden className="opening-queue" style={{ '--people': Math.max(people, 1) } as CSSProperties}>
        <div className="opening-people">
          {Array.from({ length: people }, (_, at) => (
            // The first buyer stays the first buyer, whatever is typed
            // oxlint-disable-next-line react/no-array-index-key
            <span key={at} style={{ '--at': at } as CSSProperties}>
              <Person look={at === 0 ? YOU : lookOf(at)} />
            </span>
          ))}
        </div>
        <div key={seed} className="opening-poster">
          <Poster seed={seed} name={name} className="size-full" />
        </div>
      </div>
    </section>
  );
}
