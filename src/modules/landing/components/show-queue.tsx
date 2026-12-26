import type { CSSProperties, ReactNode } from 'react';
import { Poster } from '@/common/components/poster';
import { Holder } from '@/modules/landing/components/holder';
import type { Example } from '@/modules/landing/constants';
import { LOOKS, type Look, lookOf } from '@/modules/landing/helpers/crowd';
import { fullPriceOf } from '@/modules/landing/helpers/shows';

export interface Shown extends Pick<Example, 'id' | 'name' | 'when' | 'city' | 'price' | 'children'> {
  /** Behind the others, with the poster turned round. */
  back?: boolean;
  /** Its place, in steps of the queue. */
  at: number;
  look?: Look;
  /** Stands in front of whoever holds the poster. */
  extra?: ReactNode;
  className?: string;
}

/** Whoever steps back is printed in one ink. */
const IN_THE_BACK: Look = { head: '#d9920a', body: '#d9920a' };

/** The shows queue up: somebody holds up the poster of each, and stands on its date. */
export const ShowQueue = ({ shows }: { shows: readonly Shown[] }) => (
  <ul className="shows">
    {shows.map(({ id, name, when, city, price, children, back = false, at, look, extra, className = '' }, i) => (
      // They keep their order, and one of them may be renamed by the visitor
      // oxlint-disable-next-line react/no-array-index-key
      <li key={i} data-back={back} aria-hidden={back} className={className} style={{ '--i': i, '--at': at } as CSSProperties}>
        <p className="sr-only">
          {name}, {when}, {city}, {fullPriceOf(price)}
          {children && ', for children'}.
        </p>
        <div aria-hidden className="stands">
          <Holder look={back ? IN_THE_BACK : (look ?? { ...lookOf(i + 1, 'yellow'), head: LOOKS.paper })}>
            <Poster seed={id} name={name} />
            <p className="snipe">
              <span>{city}</span>
              <Price of={price} />
            </p>
          </Holder>
          {extra}
        </div>
        <b aria-hidden className="day">
          {when}
        </b>
      </li>
    ))}
  </ul>
);

/** With small paise, as on a price tag. */
function Price({ of }: { of: number }) {
  const [rupees, paise] = fullPriceOf(of).split('.');
  return (
    <b className="display">
      {rupees}
      {paise && <sup>.{paise}</sup>}
    </b>
  );
}
